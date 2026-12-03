# Hypothetical teaching examples, base R
p <- seq(0,1,length.out=501)
# 1
.02*.9/(.02*.9+.98*.05)
# 2–3
a <- 2; b <- 2; k <- 15; n <- 20
matplot(p,cbind(dbeta(p,a,b),dbeta(p,k+1,n-k+1),dbeta(p,a+k,b+n-k)),type="l",lty=1)
# 4
dbeta(p,2+7+8,2+3+2)
# 5
matplot(p,cbind(dbeta(p,16,6),dbeta(p,25,15)),type="l")
# 6
qbeta(c(.025,.975),17,7)
# 7
exp(lbeta(16,6)+20*log(2))
# 8
v <- 1/(1+1/4); m <- v*2; qnorm(c(.025,.975),m,sqrt(v))
# 9
set.seed(20); mean(rbeta(100000,16,6)>rbeta(100000,11,11))
# 10
p_event <- .8
c(act=(1-p_event)*2,wait=p_event*10)
