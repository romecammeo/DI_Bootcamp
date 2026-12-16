class Text:
    def __init__(self, text):
        self.text = text

    def word_frequency(self, word):
        words = self.text.split()
        count = words.count(word)
        return count if count else None

    def most_common_word(self):
        frequencies = {}
        for word in self.text.split():
            if word not in frequencies:
                frequencies[word] = 1
            else:
                frequencies[word] += 1

        if not frequencies:
            return None
        return max(frequencies, key=frequencies.get)

    def unique_words(self):
        return sorted(set(self.text.split()))

    @classmethod
    def from_file(cls, file_path):
        with open(file_path, "r", encoding="utf-8") as file:
            return cls(file.read())


if __name__ == "__main__":
    text = Text("Python is fun and Python is useful")
    print("Python frequency:", text.word_frequency("Python"))
    print("Most common word:", text.most_common_word())
    print("Unique words:", text.unique_words())
