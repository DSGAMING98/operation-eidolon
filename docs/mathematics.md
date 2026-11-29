# Mathematical model

The following equations summarize the browser simulation and selected reference routines. Coordinates are in scene units; time is measured in seconds.

## Movement and collision

$$
\mathbf{p}_{t+\Delta t}=\mathbf{p}_t+v\Delta t\,\hat{\mathbf{u}}
$$

A horizontal axis-aligned obstacle with center $(c_x,c_z)$, width $w$, depth $d$ and actor radius $r$ blocks a point when

$$
|x-c_x|<w/2+r,\qquad |z-c_z|<d/2+r.
$$

For intended displacement $(\Delta x,\Delta z)$, use

$$
n=\max(1,\lceil\max(|\Delta x|,|\Delta z|)/0.15\rceil).
$$

Each substep tests X and Z separately. A segment query samples points at intervals no greater than 0.20 units, using the same expanded footprint.

## Navigation

For grid step $s$, orthogonal and diagonal movement costs are $s$ and $s\sqrt2$. A* uses

$$
f(n)=g(n)+h(n),\qquad h(n)=\sqrt{(x_n-x_g)^2+(z_n-z_g)^2}.
$$

The search has a finite expansion budget and rejects diagonal corner cutting. Postprocessing keeps only segments that satisfy clearance tests.

## Camera and radar

A heading-up map rotates a displacement into the camera frame:

$$
\begin{bmatrix}u\\v\end{bmatrix}=
\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}
\begin{bmatrix}x-x_p\\z-z_p\end{bmatrix}.
$$

If the projected objective exceeds the radar radius $R$, clamp it to the edge by multiplying by $R/\sqrt{u^2+v^2}$.

## Animation and feedback

A recoil state decays exponentially,

$$
k(t+\Delta t)=k(t)e^{-\lambda\Delta t}.
$$

A reload dip can use $\sin(\pi q)$, where $q\in[0,1]$ is normalized reload progress. Smooth pose interpolation uses a bounded factor $\alpha=\min(1,c\Delta t)$.

## Health and resource invariants

Hit damage is clamped to nonnegative values and health never needs to fall below zero in the mathematical model. For a reload with magazine capacity $C$, magazine $m$ and reserve $a$,

$$
\delta=\min(C-m,a),\quad m'=m+\delta,\quad a'=a-\delta.
$$

Thus $m'+a'=m+a$ during a reload. Weapon switching stores each weapon's magazine and reserve separately.
