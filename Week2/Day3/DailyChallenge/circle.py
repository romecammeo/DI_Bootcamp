from math import pi


class Circle:
    def __init__(self, radius=None, *, diameter=None):
        if (radius is None) == (diameter is None):
            raise ValueError("Specify either radius or diameter.")
        self.radius = radius if radius is not None else diameter / 2
        if self.radius < 0:
            raise ValueError("Radius cannot be negative.")

    @property
    def diameter(self):
        return self.radius * 2

    @property
    def area(self):
        return pi * self.radius ** 2

    def __str__(self):
        return f"Circle(radius={self.radius}, diameter={self.diameter})"

    def __repr__(self):
        return f"Circle(radius={self.radius})"

    def __add__(self, other):
        if not isinstance(other, Circle):
            return NotImplemented
        return Circle(radius=self.radius + other.radius)

    def __gt__(self, other):
        if not isinstance(other, Circle):
            return NotImplemented
        return self.radius > other.radius

    def __eq__(self, other):
        if not isinstance(other, Circle):
            return NotImplemented
        return self.radius == other.radius

    def __lt__(self, other):
        if not isinstance(other, Circle):
            return NotImplemented
        return self.radius < other.radius


if __name__ == "__main__":
    c1 = Circle(radius=3)
    c2 = Circle(diameter=10)
    c3 = Circle(diameter=6)

    print(c1)
    print(c2)
    print("Area:", c1.area)
    print("Combined:", c1 + c2)
    print("c2 is bigger than c1:", c2 > c1)
    print("c1 equals c3:", c1 == c3)
    print("Sorted:", sorted([c2, c1, c3]))
