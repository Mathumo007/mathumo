"""Bounded, reproducible experiments. Index denotes a case, not a proof."""
from math import comb, gcd, isqrt, prod
from functools import lru_cache

@lru_cache(maxsize=100000)
def prime(n):
    return n >= 2 and all(n % d for d in range(2, isqrt(n)+1))

def next_prime(n):
    while not prime(n+1): n += 1
    return n+1

def factors(n):
    result={}
    d=2
    while d*d<=n:
        while n%d==0:
            result[d]=result.get(d,0)+1
            n//=d
        d+=1
    if n>1:result[n]=1
    return result

def sample(agent, i):
    if agent==1:
        n=i+2; v=n; steps=0
        while v!=1 and steps<10000:
            v=v//2 if v%2==0 else 3*v+1;steps+=1
        return dict(n=n,steps=steps,terminal=v)
    if agent==2:
        n=2*i+4;p=next((p for p in range(2,n//2+1) if prime(p) and prime(n-p)),None)
        return dict(n=n,prime_pair=[p,n-p] if p else None)
    if agent==3:
        n=2*i+3;return dict(start=n,twin=prime(n) and prime(n+2))
    if agent==4:
        n=i+1;p=next_prime(n*n);return dict(n=n,first_prime=p,inside=p<(n+1)**2)
    if agent==5:
        # Deduplicate by only evaluating prime starting points.
        n=i+2
        if not prime(n):return dict(n=n,prime=False)
        q=next_prime(n);return dict(p=n,q=q,gap_test=(q-n-1)**2<4*n)
    if agent==6:
        n=2*i+7;q=next((q for q in range(2,(n-2)//2+1) if prime(q) and prime(n-2*q)),None)
        return dict(n=n,p=n-2*q if q else None,q=q)
    if agent==7:
        length=3+i%90
        # Advance the starting prefix depth with the block; cap per-experiment work.
        length=3+i
        row=[];p=1
        for _ in range(length):
            p=next_prime(p);row.append(p)
        while len(row)>1:row=[abs(a-b) for a,b in zip(row,row[1:])]
        return dict(depth=length-1,first_difference=row[0])
    if agent==8:
        n=2*i+3;sigma=prod((p**(e+1)-1)//(p-1) for p,e in factors(n).items())
        return dict(n=n,divisor_sum=sigma,perfect=sigma==2*n)
    if agent==9:
        # Exhaust all ordered edge triples with largest edge c.
        c=i+1;hits=[];bricks=0
        edges=[a for a in range(1,c+1) if isqrt(a*a+c*c)**2==a*a+c*c]
        for j,a in enumerate(edges):
            for b in edges[j:]:
                if isqrt(a*a+b*b)**2!=a*a+b*b:continue
                bricks+=1
                if isqrt(a*a+b*b+c*c)**2==a*a+b*b+c*c:hits.append([a,b,c])
        return dict(largest_edge=c,euler_bricks=bricks,perfect_cuboids=hits)
    if agent==10:
        c=i+3;best=None
        for a in range(1,(c+1)//2):
            b=c-a
            if gcd(a,b)>1:continue
            rad=prod(set(factors(a))|set(factors(b))|set(factors(c)))
            if best is None or rad<best[2]:best=[a,b,rad]
        return dict(c=c,min_radical_witness=best)
    if agent==11:
        # For three runners with speeds 0,1,k, test the stationary runner.
        k=i+2;den=6*k
        t=next((t for t in range(den) if all(3*min(v*t%den,den-v*t%den)>=den for v in (1,k))),None)
        return dict(speeds=[0,1,k],witness=[t,den] if t is not None else None)
    n=i+3
    # For value n, r>n is impossible since C(r,1)=r and interior entries are >=r.
    positions=[]
    for r in range(2,n+1):
        for k in range(1,r//2+1):
            value=comb(r,k)
            if value>n:break
            if value==n:positions.extend([[r,k]] if 2*k==r else [[r,k],[r,r-k]])
    return dict(value=n,positions=positions)

TASKS=[
 'Count Collatz steps and record terminal values.',
 'Find a prime-pair witness for each even integer.',
 'Scan consecutive odd starting points for twin-prime pairs.',
 'Find a prime strictly between consecutive squares.',
 'Check consecutive prime gaps using exact integer arithmetic.',
 'Represent odd integers as p + 2q with p and q prime.',
 'Compute leading entries of successive prime-difference rows.',
 'Factor odd candidates and compare divisor sums with twice the candidate.',
 'Search integer cuboids by largest edge and test all four diagonals.',
 'Search coprime a + b = c triples for small radicals.',
 'Construct rational separation times for a three-runner subfamily.',
 'Count occurrences of specific values in Pascal rows.'
]
