# Computer Science test pack: data representation and programming basics

OCR J277. Covers 1.2.3 Units, 1.2.4 Data storage (numbers, characters, images, sound), 2.2.1 Programming fundamentals and 2.2.2 Data types.

Full notes, flashcards and questions for all of this are in the app (Learn, Recall, Test). This pack is the paper version: a one-page cheat sheet, exercises, and a timed test with answers at the back.

---

## One-page cheat sheet

**Units:** bit, nibble (4 bits), byte (8 bits), KB, MB, GB, TB, PB. Each step up is ×1,000 (1,024 is also accepted; say which you used).

**8-bit place values:** 128 64 32 16 8 4 2 1. Range: denary 0–255, binary 00000000–11111111, hex 00–FF.

**Hex table:** 0=0000 1=0001 2=0010 3=0011 4=0100 5=0101 6=0110 7=0111 8=1000 9=1001 A=1010 B=1011 C=1100 D=1101 E=1110 F=1111

**Fewer than 8 bits:** pad zeros on the LEFT. 11010 = 00011010.

**Binary addition:** 0+0=0, 0+1=1, 1+1=0 carry 1, 1+1+1=1 carry 1. **Overflow** = the result needs more bits than are available, so the carry from the most significant bit is lost.

**Shifts:** left by n multiplies by 2ⁿ, right by n divides by 2ⁿ. Bits pushed off the end are lost (a 1 lost on a left shift gives a wrong answer; a right shift loses precision).

**MSB** = leftmost bit (biggest value). **LSB** = rightmost bit (worth 1).

**Characters:** n bits give 2ⁿ characters. The exam uses 8-bit ASCII. Codes are in order (if A is 65, B is 66). Unicode = more bits, many more characters, bigger files.

**Images:** pixels, each with a colour code. Metadata = height, width, colour depth. More colour depth or more resolution = better quality AND bigger file.

**Sound:** sampled at regular intervals. Sample rate (Hz), duration (s), bit depth. Higher sample rate or bit depth = better quality AND bigger file.

**File size formulas (answer in BITS, then ÷8 for bytes, ÷1,000 per step up):**
- Text: bits per character × number of characters
- Image: colour depth × height × width
- Sound: sample rate × duration (s) × bit depth

**Operators (exam / Python):** MOD / %, DIV / //, ^ / ** (in Python ^ is NOT power).
**Comparison:** == != < <= > >=. `=` assigns, `==` compares.
**Boolean:** AND (both), OR (at least one), NOT (flips). Between 1 and 100 uses AND. Outside the range uses OR.

**Constructs:** sequence, selection (if/elif/else), iteration. `for` = count-controlled. `while` and do-until = condition-controlled. `range(1, 6)` gives 1 to 5.

**Data types:** integer, real (float), Boolean, character, string. Phone number = string. `input()` always returns a string, so cast with `int()` or `float()`. `int(3.9)` is 3.

---

## Exercises

Do these without a calculator, with the working shown. Answers are in the next section.

### Exercise 1: number conversions

1. Convert 10110101 to denary.
2. Convert 77 to 8-bit binary.
3. Convert hex C3 to denary.
4. Convert 142 to a 2-digit hex number.
5. Convert 01111010 to hex.
6. Convert hex F2 to binary.
7. Write 1011 as an 8-bit number.
8. Add 00010110 and 00011011.
9. Add 11110000 and 00010000. What goes wrong?
10. Shift 00000111 left by 4 places. Give the binary and the denary answer.
11. Shift 11010000 right by 3 places. Give the binary and the denary answer.
12. Shift 01101000 left by 2 places. Is the answer 104 × 4? Explain.

### Exercise 2: file sizes

Give each answer in the unit asked for. Use 1 KB = 1,000 bytes.

a. A text file has 12,000 characters in 8-bit ASCII. Size in KB?
b. An image is 200 × 100 pixels with a colour depth of 4 bits. Size in KB?
c. A sound file is 3 seconds long, sampled at 44,100 Hz with a bit depth of 16. Size in KB?
d. A 32 GB memory card holds 5 MB photos. How many whole photos fit? (1 GB = 1,000 MB)
e. How many different colours can a colour depth of 6 bits represent?

### Exercise 3: trace the code

State the output of each. Python for the code, OCR notation for the expressions.

1. `25 MOD 7`   2. `25 DIV 7`   3. `2 ^ 6`
4. ```python
   x = "5"
   y = 4
   print(int(x) + y)
   ```
5. ```python
   print("5" + "4")
   ```
6. ```python
   count = 0
   while count < 3:
       count = count + 1
       print(count * count)
   ```
7. ```python
   for i in range(3):
       print(i)
   ```
8. ```python
   temp = 18
   sunny = True
   if temp >= 20 and sunny:
       print("Shorts")
   elif temp >= 15:
       print("T-shirt")
   else:
       print("Coat")
   ```

### Exercise 4: data types and conditions

1. Choose the best data type for each: (a) the number of goals in a match (b) a player's height in metres, 1.82 (c) whether a player was substituted (d) a postcode (e) a grade letter.
2. A program says `age = input("Age? ")` then `print(age + 1)` and crashes. Explain why and write the fix.
3. Write a condition that is True when `mark` is between 40 and 60 inclusive.
4. Write a condition that is True when `mark` is below 40 or above 60.
5. Write a line of code that is True when the integer `n` is divisible by 5 exactly.
6. A student writes `print(2 ^ 3)` in Python hoping for 8. Explain why it does not work and write the corrected line.
7. Which line gives 5 to the power of 2 in Python: `5 ^ 2`, `5 ** 2`, `5 % 2` or `5 // 2`?

---

## Exercise answers

**Exercise 1**
1. 181 (128 + 32 + 16 + 4 + 1)
2. 01001101 (64 + 8 + 4 + 1)
3. 195 (12 × 16 + 3)
4. 8E (142 ÷ 16 = 8 remainder 14)
5. 7A (0111 = 7, 1010 = A)
6. 11110010
7. 00001011
8. 00110001 (22 + 27 = 49)
9. 11110000 + 00010000 = 256, which needs 9 bits. Overflow: the carry is lost and 00000000 is stored.
10. 01110000 = 112 (7 × 16)
11. 00011010 = 26 (208 ÷ 8)
12. 10100000 = 160. No: 104 × 4 = 416, which is more than 255. A 1 was shifted off the left end, so the result is wrong.

**Exercise 2**
a. 12,000 × 8 = 96,000 bits ÷ 8 = 12,000 bytes = 12 KB
b. 200 × 100 × 4 = 80,000 bits ÷ 8 = 10,000 bytes = 10 KB
c. 44,100 × 3 × 16 = 2,116,800 bits ÷ 8 = 264,600 bytes = 264.6 KB
d. 32 GB = 32,000 MB. 32,000 ÷ 5 = 6,400 photos
e. 2⁶ = 64 colours

**Exercise 3**
1. 4  2. 3  3. 64  4. 9  5. 54 (two strings are joined)
6. 1, then 4, then 9 (each on its own line)
7. 0, 1, 2 (each on its own line)
8. T-shirt (first condition is False because temp is below 20; second is True)

**Exercise 4**
1. (a) integer (b) real (c) Boolean (d) string (e) character
2. `input()` returns a string, and you cannot add an integer to a string. Fix: `age = int(input("Age? "))`
3. `mark >= 40 AND mark <= 60`
4. `mark < 40 OR mark > 60`
5. `n MOD 5 == 0` (Python: `n % 5 == 0`)
6. In Python `^` is not the power operator. Corrected: `print(2 ** 3)`. (On the exam paper, OCR notation does use `^`.)
7. `5 ** 2`

---

## Timed test

**36 marks. 40 minutes. No calculator.** Show all working.

**1.** (a) Convert the binary number 11000101 to denary. [1]
(b) Convert the denary number 250 to a 2-digit hexadecimal number. [2]

**2.** (a) Add the 8-bit binary numbers 01111000 and 00110110. [2]
(b) The numbers 11100000 and 00100000 are added in an 8-bit register. State what type of error occurs. [1]

**3.** (a) Shift 00010110 left by 2 places. Give the new binary number. [1]
(b) State the effect of this shift on the denary value. [1]
(c) Shift 00010110 right by 1 place. Give the new binary number. [1]

**4.** The character code for "K" is 01001011.
(a) Give the 8-bit character code for "N". [2]
(b) Calculate how many different characters can be represented using 7 bits. [1]
(c) State one way in which Unicode differs from ASCII. [1]

**5.** An image is 320 pixels wide and 200 pixels high, with a colour depth of 8 bits.
(a) Calculate the file size in kilobytes. Use 1 KB = 1,000 bytes. [3]
(b) The resolution of the image is doubled in both width and height. Describe the effect on the quality and the file size of the image. [1]

**6.** A sound recording lasts 15 seconds with a sample rate of 10,000 Hz and a bit depth of 8. Calculate the file size in kilobytes. [3]

**7.** Explain why a computer stores all data in binary. [2]

**8.** State the value of (a) `34 MOD 8` and (b) `34 DIV 8`. [2]

**9.** State the output of this program. [2]
```python
total = 0
for n in range(1, 6):
    if n % 2 == 0:
        total = total + n
print(total)
```

**10.** State the most suitable data type for each: (a) the number of goals scored in a match, (b) whether a player was substituted, (c) the average height of the team in metres. [3]

**11.** A program contains `score = input("Enter score: ")` followed by `bonus = score + 10`. The program crashes. Explain why and write a corrected first line. [3]

**12.** Write a program that asks the user to enter a whole number, then outputs "Even" if it is even and "Odd" if it is not. [4]

---

## Mark scheme

**1.** (a) 197 [1]. (b) 250 ÷ 16 = 15 remainder 10 [1]; FA [1].

**2.** (a) Column addition [1]; 10101110 [1]. (b) Overflow [1].

**3.** (a) 01011000 [1]. (b) Multiplies by 4 [1]. (c) 00001011 [1].

**4.** (a) N is 3 after K [1]; 01001110 [1]. (b) 2⁷ = 128 [1]. (c) Any one: uses more bits per character / represents many more characters (all languages, emoji) / files are larger [1].

**5.** (a) 320 × 200 × 8 = 512,000 bits [1]; ÷ 8 = 64,000 bytes [1]; 64 KB [1]. (b) Better quality / more detail AND a larger file (four times as many pixels) [1].

**6.** 10,000 × 15 × 8 = 1,200,000 bits [1]; ÷ 8 = 150,000 bytes [1]; 150 KB [1].

**7.** Computers are made of circuits/switches that are on or off [1]; binary has two values (1 and 0) which match, so all other data must be converted into binary to be processed [1].

**8.** (a) 2 [1]. (b) 4 [1].

**9.** 6 [2]. (n takes 1 to 5; only 2 and 4 are even; 2 + 4 = 6.) One mark for 6, or one mark for showing 2 and 4 selected.

**10.** (a) Integer [1]. (b) Boolean [1]. (c) Real [1].

**11.** `input()` returns a string [1]; you cannot add an integer to a string [1]; `score = int(input("Enter score: "))` [1].

**12.** Input stored in a variable [1]; cast to an integer [1]; selection testing `n MOD 2 == 0` (or `% 2`) [1]; correct outputs in correct branches [1].
Model answer:
```python
n = int(input("Enter a whole number: "))
if n % 2 == 0:
    print("Even")
else:
    print("Odd")
```

**Grade guide (rough, for self-checking):** 30+ strong, 24–29 secure, 18–23 revisit the calculations and traces, under 18 go back through the notes and cards first.
