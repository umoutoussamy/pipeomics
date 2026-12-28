/** Compares the lists of genes or proteins of several branches. Only needs R itself: the tests that wrote the lists already brought it. */
export const JOIN_SCRIPT = String.raw`# Usage: Rscript compare_lists.R <genes|proteins> <all|two|one> <adjusted p> <compared.tsv> <overlap.pdf> <method=results.tsv> <method=results.tsv>...
# Each results.tsv is the table of one test. A method finds a gene when its adjusted p is below the limit.
# The rule says which genes to keep: found by all the methods, by at least two, or by at least one. They must agree on the direction.
# compared.tsv has one line per gene tested by at least one method. For the steps that read it:
#   log2FoldChange  mean of the methods that agree
#   pvalue          the least good p-value among as many methods as the rule asks for
#   padj            the same with the adjusted p. It is 1 for the genes that the rule does not keep.
args <- commandArgs(trailingOnly = TRUE)
kind <- args[1]
limit <- as.numeric(args[3])
inputs <- args[-(1:5)]
methods <- sub("=.*", "", inputs)
needed <- switch(args[2], all = length(inputs), two = 2, one = 1)

pick <- function(table, names, file) {
  found <- intersect(names, colnames(table))
  if (length(found) == 0) stop(file, " has no column named ", paste(names, collapse = " or "), ".")
  table[[found[1]]]
}
lists <- lapply(sub("^[^=]*=", "", inputs), function(file) {
  x <- read.delim(file, check.names = FALSE, quote = "")
  key <- as.character(if (kind == "proteins") pick(x, "protein", file) else x[[1]])
  res <- data.frame(key = key, gene = as.character(x[[1]]), change = as.numeric(pick(x, c("log2FoldChange", "logFC", "log2FC"), file)),
                    p = as.numeric(pick(x, c("pvalue", "PValue", "P.Value"), file)), padj = as.numeric(pick(x, c("padj", "FDR", "adj.P.Val"), file)))
  res[!is.na(res$key) & !duplicated(res$key), ]
})
keys <- unique(unlist(lapply(lists, "[[", "key")))
common <- Reduce(intersect, lapply(lists, "[[", "key"))
if (length(common) == 0) stop("The lists have no name in common: do the branches use the same kind of names?")
column <- function(name) {
  m <- vapply(lists, function(x) x[[name]][match(keys, x$key)], numeric(length(keys)))
  matrix(m, nrow = length(keys), dimnames = list(NULL, methods))
}
change <- column("change")
p <- column("p")
padj <- column("padj")
found <- !is.na(padj) & !is.na(change) & padj < limit & change != 0

# The direction that most methods find. Without any, or with as many on both sides, that of the smallest p-value.
up <- rowSums(found & change > 0)
down <- rowSums(found & change < 0)
best <- apply(p, 1, function(x) if (all(is.na(x))) NA else which.min(x))
surest <- sign(change[cbind(seq_along(keys), best)])
direction <- ifelse(up > down, 1, ifelse(down > up, -1, surest))
agree <- !is.na(change) & !is.na(direction) & sign(change) == direction
votes <- pmax(up, down)
kept <- votes >= needed

# As many methods as the rule asks for have a p-value at least this good, in this direction.
rule_p <- function(m) {
  m[!agree | is.na(m)] <- 1
  apply(m, 1, function(x) sort(x)[needed])
}
mean_change <- rowSums(ifelse(agree, change, 0)) / pmax(rowSums(agree), 1)
gene <- rep(NA_character_, length(keys))
for (x in lists) gene <- ifelse(is.na(gene), x$gene[match(keys, x$key)], gene)
result <- data.frame(gene = gene)
if (kind == "proteins") result$protein <- keys
result <- cbind(result, kept = ifelse(kept, "yes", "no"), found_by = votes,
  direction = ifelse(votes == 0, "", ifelse(direction > 0, "up", "down")),
  log2FoldChange = mean_change, pvalue = rule_p(p), padj = ifelse(kept, rule_p(padj), 1))
for (i in seq_along(methods)) {
  result[[paste0(methods[i], "_log2FoldChange")]] <- change[, i]
  result[[paste0(methods[i], "_padj")]] <- padj[, i]
}
result <- result[order(!kept, -votes, result$pvalue), ]
write.table(result, args[4], sep = "\t", quote = FALSE, row.names = FALSE)

# The figure: circles for two or three methods, one line per combination for more.
any_found <- rowSums(found) > 0
opposite <- sum(up > 0 & down > 0)
code <- as.vector(found %*% 2^(seq_along(methods) - 1))
count <- function(set) sum(code == sum(2^(set - 1)))
rule <- if (needed == length(methods)) paste("found by", if (needed == 2) "both" else paste("all", needed)) else paste("found by at least", needed)
teal <- "#0f766e"
light <- "#e9eef0"
n <- length(methods)
pdf(args[5], width = 8, height = 7.5)
par(mar = c(3.2, 1, 3.4, 1), family = "sans")
if (n <= 3) {
  if (n == 2) { cx <- c(-0.6, 0.6); cy <- c(0, 0) } else { cx <- c(-0.6, 0.6, 0); cy <- c(0.5, 0.5, -0.5) }
  r <- if (n == 2) 1.05 else 1
  plot(NULL, xlim = c(-2, 2), ylim = c(-1.9, 1.9), asp = 1, axes = FALSE, xlab = "", ylab = "")
  side <- seq(-2, 2, length.out = 900)
  inside <- lapply(seq_len(n), function(i) outer(side, side, function(y, x) (x - cx[i])^2 + (y - cy[i])^2 <= r^2))
  layers <- Reduce("+", inside)
  colours <- matrix(ifelse(layers >= needed, teal, ifelse(layers > 0, light, "#ffffff")), nrow = length(side))
  rasterImage(as.raster(colours[rev(seq_along(side)), ]), -2, -2, 2, 2)
  symbols(cx, cy, circles = rep(r, n), inches = FALSE, add = TRUE, fg = "#475569", lwd = 1.5)
  spots <- if (n == 2) list(list(1, -1.05, 0), list(2, 1.05, 0), list(1:2, 0, 0)) else
    list(list(1, -1, 0.8), list(2, 1, 0.8), list(3, 0, -1), list(1:2, 0, 0.95), list(c(1, 3), -0.62, -0.18), list(2:3, 0.62, -0.18), list(1:3, 0, 0.2))
  for (s in spots) text(s[[2]], s[[3]], count(s[[1]]), cex = 1.5, font = 2, col = if (length(s[[1]]) >= needed) "white" else "#0f172a")
  if (n == 2) text(cx * 1.3, c(1.3, 1.3), methods, cex = 1.3) else text(c(-1.05, 1.05, 0), c(1.62, 1.62, -1.68), methods, cex = 1.3)
} else {
  combos <- sort(table(code[any_found]), decreasing = TRUE)
  total <- length(combos)
  combos <- combos[seq_len(min(20, total))]
  shown <- length(combos)
  plot(NULL, xlim = c(-n - 0.5, 10), ylim = c(-shown - 0.5, 1.4), axes = FALSE, xlab = "", ylab = "")
  text(seq_len(n) - n - 0.6, 0.1, methods, srt = 35, adj = c(0, 0.5), cex = 0.9)
  for (k in seq_len(shown)) {
    members <- bitwAnd(as.integer(names(combos)[k]), as.integer(2^(seq_len(n) - 1))) > 0
    points(seq_len(n) - n - 0.5, rep(-k, n), pch = 19, cex = 1.7, col = ifelse(members, "#0f172a", "#d5dbe1"))
    rect(0.2, -k - 0.32, 0.2 + 8.5 * combos[k] / max(combos), -k + 0.32, border = NA, col = if (sum(members) >= needed) teal else "#a9b4c0")
    text(0.35 + 8.5 * combos[k] / max(combos), -k, combos[k], adj = 0, cex = 0.95)
  }
  if (shown == 0) text(4, -0.5, "No method finds anything.")
  if (total > shown) mtext(paste("The", shown, "largest combinations of", total, "are shown."), side = 1, line = 0.4, cex = 0.9)
}
title(main = paste0(sum(kept), " ", kind, " ", rule), cex.main = 1.4)
notes <- paste0("Adjusted p below ", args[3], ". The kept ", kind, " are in green.")
if (opposite > 0) notes <- paste0(notes, " ", opposite, " found in opposite directions.")
mtext(notes, side = 1, line = 1.8, cex = 0.95)
invisible(dev.off())
message(sum(kept), " ", kind, " ", rule, ", among ", sum(any_found), " that at least one method finds (adjusted p < ", args[3], ").",
        if (opposite > 0) paste0(" ", opposite, " change in opposite directions, depending on the method."))
`;
