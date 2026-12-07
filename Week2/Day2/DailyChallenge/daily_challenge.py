import math


class Pagination:
    def __init__(self, items=None, page_size=10):
        self.items = [] if items is None else items
        self.page_size = int(page_size)
        if self.page_size <= 0:
            raise ValueError("Page size must be positive")
        self.current_idx = 0
        self.total_pages = math.ceil(len(self.items) / self.page_size)

    def get_visible_items(self):
        start = self.current_idx * self.page_size
        end = start + self.page_size
        return self.items[start:end]

    def go_to_page(self, page_num):
        if not isinstance(page_num, int) or not 1 <= page_num <= self.total_pages:
            raise ValueError("Page number is out of range")
        self.current_idx = page_num - 1

    def first_page(self):
        self.current_idx = 0
        return self

    def last_page(self):
        self.current_idx = max(0, self.total_pages - 1)
        return self

    def next_page(self):
        if self.current_idx < self.total_pages - 1:
            self.current_idx += 1
        return self

    def previous_page(self):
        if self.current_idx > 0:
            self.current_idx -= 1
        return self

    def __str__(self):
        return "\n".join(str(item) for item in self.get_visible_items())

    # Aliases for the bonus example's camelCase method names.
    nextPage = next_page
    getVisibleItems = get_visible_items


if __name__ == "__main__":
    alphabetList = list("abcdefghijklmnopqrstuvwxyz")
    p = Pagination(alphabetList, 4)
    print(p.get_visible_items())
    p.next_page()
    print(p.get_visible_items())
    p.last_page()
    print(p.get_visible_items())

    for invalid_page in (10, 0):
        try:
            p.go_to_page(invalid_page)
        except ValueError as error:
            print(f"ValueError: {error}")

    p.first_page()
    print(str(p))
    print(p.next_page().next_page().next_page().get_visible_items())
