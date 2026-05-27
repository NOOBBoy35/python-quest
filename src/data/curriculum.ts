export type ModuleId = 'variables' | 'math' | 'conditionals' | 'loops' | 'lists' | 'io' | 'fstrings' | 'functions' | 'dictionaries' | 'modules';

export interface LessonSegment {
  type: 'text' | 'analogy' | 'code-demo';
  content: string;
}

export interface CurriculumModule {
  id: ModuleId;
  title: string;
  description: string;
  icon: string; // matches lucide-react icon name
  lessons: LessonSegment[];
  initialCode: string;
  challenge: string;
  challengeValidationCode: string;
  challengeHint: string;
}

export const curriculum: CurriculumModule[] = [
  {
    id: 'variables',
    title: 'Variables & Data Types',
    description: 'Learn how to store information.',
    icon: 'Box',
    lessons: [
      {
        type: 'text',
        content: 'Welcome to Python! In programming, we need a way to store information. We do this using variables.'
      },
      {
        type: 'analogy',
        content: 'Think of a variable like a box that holds a specific type of toy. You can write a label on the box, and whenever you want the toy, you just look for the label!'
      },
      {
        type: 'text',
        content: 'There are different types of "toys" (data):\\n- Strings: Text, like your name ("Alice").\\n- Integers: Whole numbers (10).\\n- Floats: Numbers with decimals (3.14).\\n- Booleans: True or False.'
      }
    ],
    initialCode: `# Let's create some variables!
player_name = "Hero"
score = 100
is_winner = False

print(player_name)
print(score)
`,
    challenge: 'Create a variable called "age" and set it to your age. Then, print it out!',
    challengeValidationCode: `
import re
assert "age" in globals(), "You need to create a variable named 'age'."
assert type(age) == int, "Make sure your 'age' variable is a number (integer), not a string."
assert re.search(r'print\\s*\\(\\s*age\\s*\\)', __student_code__), "Don't forget to print the age variable exactly using print(age)!"
`,
    challengeHint: 'Try writing `age = 12` and then `print(age)` on the next line.'
  },
  {
    id: 'math',
    title: 'Basic Math & Operators',
    description: 'Doing math in Python.',
    icon: 'Calculator',
    lessons: [
      {
        type: 'text',
        content: 'Python is a great calculator. You can use operators like + (add), - (subtract), * (multiply), and / (divide).'
      },
      {
        type: 'analogy',
        content: 'If you have 10 health potions and find 5 more, you just add them together: potions = 10 + 5'
      }
    ],
    initialCode: `potions = 10
found = 5
total_potions = potions + found
print("Total potions:", total_potions)
`,
    challenge: 'Create a variable for "coins" with a value of 50. Multiply it by 2 to simulate finding a treasure, and print the result!',
    challengeValidationCode: `
import re
assert "coins" in globals(), "You need to create a variable named 'coins'."
assert "*" in __student_code__, "You must use the multiply operator (*) to multiply by 2."
assert re.search(r'\\b50\\b', __student_code__), "Make sure you use the exact number 50."
assert re.search(r'\\b2\\b', __student_code__), "Make sure you use the exact number 2 to multiply."
assert "print(" in __student_code__, "You must print the result using the print() function."

# Enforce logic: either coins = 100 (reassignment) OR printed coins * 2 (so coins is still 50)
assert coins == 100 or coins == 50, "The value of your 'coins' variable is incorrect. It should be 50 * 2."
`,
    challengeHint: 'Try writing `coins = 50 * 2` and then `print(coins)`.'
  },
  {
    id: 'fstrings',
    title: 'F-Strings',
    description: 'Mixing text and variables seamlessly.',
    icon: 'Type',
    lessons: [
      {
        type: 'text',
        content: 'F-Strings are the modern, easiest way to combine text and variables in Python. You just put an "f" before the quote and use curly braces {}.'
      },
      {
        type: 'analogy',
        content: 'Think of an f-string like a fill-in-the-blanks Mad Libs game. You write the sentence, leave a blank {box}, and Python magically puts the variable inside it!'
      }
    ],
    initialCode: `name = "Arthur"
level = 5

# Notice the 'f' right before the string!
message = f"Welcome back, {name}! You are currently level {level}."
print(message)
`,
    challenge: 'Change the name and level variables to your own name and age, then run it to see the personalized message!',
    challengeValidationCode: `
import re
assert "name" in globals(), "Don't delete the 'name' variable!"
assert "level" in globals(), "Don't delete the 'level' variable!"
assert name != "Arthur", "You need to change the 'name' variable to your own name!"
assert level != 5, "You need to change the 'level' variable to your own age!"
assert "message" in globals(), "Don't delete the 'message' variable!"
assert re.search(r'f["\\']', __student_code__), "Make sure you keep the message variable as an f-string! (it must start with f)"
`,
    challengeHint: 'Just change the text "Arthur" and the number 5 at the top of the code, then run it!'
  },
  {
    id: 'conditionals',
    title: 'Making Decisions',
    description: 'If, Elif, and Else.',
    icon: 'GitFork',
    lessons: [
      {
        type: 'text',
        content: 'Programs need to make decisions. We use if, elif, and else statements for this.'
      },
      {
        type: 'analogy',
        content: 'Imagine choosing paths in a video game. IF you go left, you find a chest. ELSE IF (elif) you go right, you fight a monster. ELSE, you stay safe.'
      }
    ],
    initialCode: `choice = "left"

if choice == "left":
    print("You found a treasure chest!")
elif choice == "right":
    print("You encounter a dragon!")
else:
    print("You stand still.")
`,
    challenge: 'Change the choice variable to "right" and run the code. See what happens!',
    challengeValidationCode: `
assert "choice" in globals(), "Don't delete the 'choice' variable!"
assert choice == "right", "You need to change the 'choice' variable to exactly 'right'."
`,
    challengeHint: 'Find the line that says `choice = "left"` and change the word inside the quotes to "right".'
  },
  {
    id: 'loops',
    title: 'Loops (For & While)',
    description: 'Doing things over and over.',
    icon: 'Repeat',
    lessons: [
      {
        type: 'text',
        content: 'When you want to repeat something in Python, you use a loop.'
      },
      {
        type: 'analogy',
        content: 'It is like repeating a magic spell. Instead of saying the spell 5 times, you just tell Python "Repeat this spell 5 times". Note the indentation!'
      }
    ],
    initialCode: `# A for loop that repeats 3 times
for i in range(3):
    print(f"Casting fireball {i+1}!")
`,
    challenge: 'Change the loop to repeat 5 times instead of 3.',
    challengeValidationCode: `
import re
assert "i" in globals(), "Make sure you keep the 'for i in range(...):' part!"
assert re.search(r'range\\s*\\(\\s*5\\s*\\)', __student_code__), "You need to use range(5) to loop exactly 5 times."
assert i == 4, "The loop needs to run exactly 5 times. (If it runs 5 times, 'i' ends at 4)."
`,
    challengeHint: 'Find the line that says `range(3)` and change the number 3 to 5.'
  },
  {
    id: 'lists',
    title: 'Lists',
    description: 'Storing many things together.',
    icon: 'List',
    lessons: [
      {
        type: 'text',
        content: 'A list is a way to store multiple items in a single variable. Lists use square brackets [].'
      },
      {
        type: 'analogy',
        content: 'Think of a list as your inventory or backpack in a game. You can add items to it, remove them, or look at the first item you picked up.'
      }
    ],
    initialCode: `inventory = ["sword", "shield", "potion"]
print("My inventory:", inventory)
print("First item:", inventory[0])
`,
    challenge: 'Add "magic map" to the list by typing `inventory.append("magic map")` on a new line.',
    challengeValidationCode: `
import re
assert "inventory" in globals(), "Don't delete the 'inventory' list!"
assert "magic map" in inventory, "You need to add 'magic map' to the inventory list."
assert re.search(r'inventory\\.append\\s*\\(', __student_code__), "You must use the .append() method to add the item!"
assert len(inventory) == 4, "You should only have exactly 4 items in your inventory!"
`,
    challengeHint: 'Go to the very bottom of the code, and type exactly: `inventory.append("magic map")`'
  },
  {
    id: 'dictionaries',
    title: 'Dictionaries',
    description: 'Storing data with Key-Value pairs.',
    icon: 'Book',
    lessons: [
      {
        type: 'text',
        content: 'A dictionary stores data using a "key" to find a "value", much like looking up a word to find its definition. Dictionaries use curly braces {}.'
      },
      {
        type: 'analogy',
        content: 'A dictionary is like a character sheet in a Role-Playing Game. You look up "Strength" to find the number 15, or "Class" to find "Wizard".'
      }
    ],
    initialCode: `character = {
    "name": "Gandalf",
    "class": "Wizard",
    "level": 20
}

print("Character Name:", character["name"])
print("Class:", character["class"])
`,
    challenge: 'Add a new key to the character dictionary called "health" with a value of 100.',
    challengeValidationCode: `
assert "character" in globals(), "Don't delete the 'character' dictionary!"
assert "health" in character, "You need to add a 'health' key to the character dictionary."
assert character["health"] == 100, "The 'health' value must be set to exactly the number 100."
`,
    challengeHint: 'You can add it inside the curly braces like `"health": 100`, or add it below like `character["health"] = 100`.'
  },
  {
    id: 'functions',
    title: 'Functions',
    description: 'Creating your own reusable commands.',
    icon: 'Wrench',
    lessons: [
      {
        type: 'text',
        content: 'A function is a block of code that only runs when it is called. You can pass data (parameters) into a function.'
      },
      {
        type: 'analogy',
        content: 'A function is like a recipe. You write it down once, and then you can cook that meal as many times as you want without rewriting the instructions!'
      }
    ],
    initialCode: `# Defining the function
def heal_player(amount):
    print(f"You drank a potion and healed for {amount} HP!")

# Calling the function
heal_player(50)
heal_player(20)
`,
    challenge: 'Create a function called `greet` that prints "Hello!" and then call it on the next line.',
    challengeValidationCode: `
import re
assert "greet" in globals(), "You need to create a function named 'greet' using the 'def' keyword."
assert callable(greet), "Make sure 'greet' is defined as a function."
assert re.search(r'^greet\\s*\\(\\s*\\)', __student_code__, re.MULTILINE), "Don't forget to actually call your function by writing greet() at the bottom without indentation!"
`,
    challengeHint: 'Write `def greet():` on one line, indent the next line and write `print("Hello!")`. Finally, call it by writing `greet()`.'
  },
  {
    id: 'modules',
    title: 'Importing Modules',
    description: 'Using code that someone else wrote.',
    icon: 'Package',
    lessons: [
      {
        type: 'text',
        content: 'Python has a massive library of built-in code. You can use "import" to bring these tools into your program.'
      },
      {
        type: 'analogy',
        content: 'Importing a module is like buying an expansion pack for your game. You suddenly get cool new tools, weapons, and abilities that someone else already made!'
      }
    ],
    initialCode: `import random

# Generate a random number between 1 and 10
dice_roll = random.randint(1, 10)

print(f"You rolled a {dice_roll}!")
`,
    challenge: 'Change the random number to roll between 1 and 100.',
    challengeValidationCode: `
import re
assert "random" in globals(), "Don't delete the 'import random' line!"
assert re.search(r'randint\\s*\\(\\s*1\\s*,\\s*100\\s*\\)', __student_code__), "You need to change the arguments of randint exactly to (1, 100)."
`,
    challengeHint: 'Find the line that says `random.randint(1, 10)` and change the 10 to 100.'
  },
  {
    id: 'io',
    title: 'Basic I/O',
    description: 'Getting user input.',
    icon: 'MessageSquare',
    lessons: [
      {
        type: 'text',
        content: 'We use print() to show information to the user, and input() to ask them a question.'
      },
      {
        type: 'analogy',
        content: 'print() is the game talking to you. input() is the game waiting for you to type an answer.'
      }
    ],
    initialCode: `# Note: In our in-browser environment, input() can be a bit tricky,
# but print() works perfectly!
print("Welcome to the final basic Python lesson!")
`,
    challenge: 'Use the `print()` function to print out a victory message of your choice!',
    challengeValidationCode: `
import re
assert "print" in __student_code__, "You need to use the print() function to show your victory message!"
# ensure they wrote a NEW print statement, or changed the existing one significantly
assert not re.search(r'print\\s*\\(\\s*["\\']Welcome to the final basic Python lesson!["\\']\\s*\\)', __student_code__), "You need to change the message inside the print() function to your OWN victory message!"
`,
    challengeHint: 'Just change the text inside `print("...")` to something like "I won!".'
  }
];
