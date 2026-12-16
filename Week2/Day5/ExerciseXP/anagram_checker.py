from pathlib import Path


class AnagramChecker:
    def __init__(self, file_path=None):
        if file_path is None:
            file_path = Path(__file__).with_name("words.txt")
        with open(file_path, "r", encoding="utf-8") as file:
            self.words = {word.lower() for word in file.read().split()}

    def is_valid_word(self, word):
        return word.lower() in self.words

    def is_anagram(self, word1, word2):
        word1 = word1.lower()
        word2 = word2.lower()
        return word1 != word2 and sorted(word1) == sorted(word2)

    def get_anagrams(self, word):
        anagrams = []
        for candidate in self.words:
            if self.is_anagram(word, candidate):
                anagrams.append(candidate)
        return sorted(anagrams)
