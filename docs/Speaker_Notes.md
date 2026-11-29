## Slide 1: The Ice Cream Shop Mystery

Welcome. Today we discover kernels, starting not with equations but with a shop owner on a hot afternoon. By the end you will see how a question about customers leads to a core idea used in machine learning. Everything here has an interactive twin in the HTML exhibition: moving vectors, changing gamma, lifting XOR into 3D and training an SVM. Use it alongside these slides.

## Slide 2: A busy summer afternoon

Set the scene. Three customers walk in. A buys chocolate, B buys chocolate and vanilla, C buys mango. Ask the audience: who is most alike? Most say A and B. Our job is to make that intuition precise. Do not mention kernels yet. The question is: how can we measure similarity mathematically?

## Slide 3: Customers become vectors

Give each flavour a slot. A one means bought, zero means not bought. Each customer is now a list of numbers, a vector. Components are flavours; the length of the vector is the number of flavours. Once preferences are numbers, we can calculate with them. In the exhibition, toggle the checkboxes and watch the vectors change.

## Slide 4: Measuring similarity: the dot product

Multiply matching components and add. A and B share chocolate, so the sum is one. A and C share nothing, so zero. Be honest about limits: a raw dot product is not normalised. A customer with a huge basket scores high against everybody. Cosine similarity fixes that by dividing by the lengths.

## Slide 5: Dot product, cosine, distance: related, not interchangeable

Use u=(1,1), v=(3,3) and w=(1,0). u and v point the same way but v is longer: cosine is exactly one, the dot product is six, the distance is 2.83. Against w, u has cosine 0.71 and dot product one. Each measure answers a different question: overlap, direction, or separation.

## Slide 6: The geometry: an angle in disguise

The dot product equals the product of lengths times the cosine of the angle between the vectors. Magnitude is length, direction is where the arrow points. Perpendicular vectors, called orthogonal, have dot product zero. Demonstrate by dragging vectors in the exhibition. The projection of one vector on another is the shadow it casts.

## Slide 7: The problem gets bigger

Now imagine hundreds of customers and many products. Chocolate buyers also buy brownies; fruit lovers buy milkshakes. Some patterns cannot be split by a straight line in the original description. Comparing every combination of features by hand explodes in size. We need a smarter way: this motivates kernels.

## Slide 8: Discovering the kernel

A kernel measures similarity as an inner product after a transformation phi. x and y are original points; phi re-describes them with richer features; K is the inner product of those descriptions. The remarkable part: we can often compute K directly from x and y without ever building phi of x. That is the kernel trick.

## Slide 9: Linear kernel

The linear kernel is the ordinary dot product, with phi the identity. It is what we used on customers. It supports linear classification: a straight line or plane. When the groups are separable that way, it is simple and fast.

## Slide 10: Polynomial kernel

The offset c balances lower and higher-order terms. The degree d sets how many features may interact. For d=2 and c=0 in two dimensions, the implicit features are x1 squared, root-two x1x2, and x2 squared. Check with x=(1,2), y=(2,1): xᵀy=4, so (4)²=16, and explicit features give 4+8+4=16. With c=1: (4+1)²=25. Interactions model things like chocolate plus brownie together.

## Slide 11: Gaussian RBF kernel

Euclidean distance drives it. Near points score near one, far points near zero. Gamma sets the reach. Small gamma is a broad, forgiving notion of similarity; large gamma is sharply local. K(x,x) is always one. In the table, distance 1 with gamma 1 gives 0.368; with gamma 5 it is 0.0067. Move the gamma slider in the lab.

## Slide 12: What makes a kernel valid?

Not every similarity score is a kernel. A valid kernel is symmetric and its Gram matrix, with entries K of xi and xj, is positive semidefinite for any finite set of points: all quadratic forms vTGv are at least zero. Mercer’s theorem links this to an inner product in some feature space. Linear, polynomial with c at least 0, and RBF all qualify. The exhibition self-test checks symmetry and positive semidefiniteness numerically.

## Slide 13: XOR: no straight line works

The four XOR points: A at minus-one-minus-one and one-one, B on the other two corners. Draw any line: it always splits at least one pair wrongly. In the original two-dimensional description, the classes are not linearly separable. We need to change the representation.

## Slide 14: The feature map: entering 3D

Add a third coordinate, the product x1 times x2. Class A points get plus one, class B get minus one. In three dimensions the plane at height zero separates them. This is an explicit feature map. The kernel trick says we can compute the inner product of mapped points without constructing them. Check: (1,1) and (1,−1) map to (1,1,1) and (1,−1,−1); dot product −1. Direct formula x1y1+x2y2+x1x2y1y2 = 1−1−1 = −1. Same answer. Lift and rotate the points in the exhibition.

## Slide 15: How AI uses kernels: support vector machines

An SVM looks for the widest margin between classes. Only points on or inside the margin, the support vectors, determine the boundary. With a kernel, the same algorithm learns curved boundaries: the decision function sums alpha-i y-i K of xi and x, plus b. Linear fails on XOR; polynomial and RBF succeed. Stress that not every AI algorithm uses kernels; SVMs and Gaussian processes are classic examples. The exhibition trains a real SVM as you add points.

## Slide 16: The complete picture

Recap the journey. A shop question became vectors, vectors gave dot products, dot products generalised to kernels, kernels hide feature spaces, and feature spaces let SVMs separate curved data. Then run the checkpoint questions below with the audience. Answers: AᵀB=1; uᵀv=0; larger gamma means less similar at a distance; x1x2 gives same-class points the same sign; support vectors define the boundary.
