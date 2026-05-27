import { ModuleId } from './curriculum';

export type QuestionType = 'mcq' | 'code';

export interface BaseQuestion {
  id: string;
  moduleId: ModuleId;
  type: QuestionType;
  text: string;
}

export interface MCQQuestion extends BaseQuestion {
  type: 'mcq';
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface CodeQuestion extends BaseQuestion {
  type: 'code';
  initialCode: string;
  validationCode: string;
  successMessage: string;
}

export type Question = MCQQuestion | CodeQuestion;

export const questions: Question[] = [
  // Variables
  {
    id: 'var_1',
    moduleId: 'variables',
    type: 'mcq',
    text: 'What type of data is: "Hello World"?',
    options: ['Integer', 'Float', 'String', 'Boolean'],
    correctAnswerIndex: 2,
    explanation: 'Any text surrounded by quotes is a String.'
  },
  {
    id: 'var_2',
    moduleId: 'variables',
    type: 'mcq',
    text: 'Which of the following is a Boolean?',
    options: ['"True"', 'False', '0.0', '1'],
    correctAnswerIndex: 1,
    explanation: 'Booleans are either True or False (without quotes).'
  },
  
  // Math
  {
    id: 'math_1',
    moduleId: 'math',
    type: 'mcq',
    text: 'What is the result of 10 / 2 in Python?',
    options: ['5', '5.0', '12', '8'],
    correctAnswerIndex: 1,
    explanation: 'Division with / in Python always results in a float (a decimal number).'
  },
  {
    id: 'math_2',
    moduleId: 'math',
    type: 'mcq',
    text: 'Which operator is used to multiply numbers?',
    options: ['x', 'X', '*', '/'],
    correctAnswerIndex: 2,
    explanation: 'The asterisk (*) is the multiplication operator in Python.'
  },

  // F-Strings
  {
    id: 'fstr_1',
    moduleId: 'fstrings',
    type: 'mcq',
    text: 'How do you correctly start an f-string?',
    options: ['stringf"..."', 'f"..."', '"f..."', 'format"..."'],
    correctAnswerIndex: 1,
    explanation: 'You put an f right before the starting quote of the string.'
  },
  {
    id: 'fstr_2',
    moduleId: 'fstrings',
    type: 'mcq',
    text: 'If score = 10, what does f"Score: {score}" print?',
    options: ['Score: {score}', 'Score: 10', 'f"Score: 10"', 'Error'],
    correctAnswerIndex: 1,
    explanation: 'The f-string replaces {score} with its value, which is 10.'
  },

  // Conditionals
  {
    id: 'cond_1',
    moduleId: 'conditionals',
    type: 'mcq',
    text: 'Which keyword is used to check an alternative condition if the first one is False?',
    options: ['else', 'elif', 'then', 'otherwise'],
    correctAnswerIndex: 1,
    explanation: '"elif" stands for "else if" and checks another condition.'
  },
  {
    id: 'cond_2',
    moduleId: 'conditionals',
    type: 'mcq',
    text: 'What is the correct way to check if two things are equal?',
    options: ['a = b', 'a == b', 'a is b', 'a equals b'],
    correctAnswerIndex: 1,
    explanation: 'A single equals sign (=) assigns a value. Double equals (==) checks for equality.'
  },

  // Loops
  {
    id: 'loop_1',
    moduleId: 'loops',
    type: 'mcq',
    text: 'Which loop is best when you know exactly how many times you want to repeat?',
    options: ['for loop', 'while loop', 'repeat loop', 'until loop'],
    correctAnswerIndex: 0,
    explanation: 'A "for" loop is typically used when you know the exact number of iterations (like for i in range(5)).'
  },
  {
    id: 'loop_2',
    moduleId: 'loops',
    type: 'mcq',
    text: 'What happens if a while loop condition is always True?',
    options: ['It stops immediately', 'It runs 10 times', 'It runs forever (infinite loop)', 'It causes a syntax error'],
    correctAnswerIndex: 2,
    explanation: 'If the condition never becomes False, the loop will run forever!'
  },

  // Lists
  {
    id: 'list_1',
    moduleId: 'lists',
    type: 'mcq',
    text: 'How do you get the FIRST item from a list called "inventory"?',
    options: ['inventory[1]', 'inventory[0]', 'inventory.first()', 'inventory[first]'],
    correctAnswerIndex: 1,
    explanation: 'Python lists are zero-indexed, meaning the first item is at position 0.'
  },
  {
    id: 'list_2',
    moduleId: 'lists',
    type: 'mcq',
    text: 'Which method adds a new item to the END of a list?',
    options: ['.add()', '.insert()', '.push()', '.append()'],
    correctAnswerIndex: 3,
    explanation: 'The .append() method adds an item to the very end of the list.'
  },

  // Dictionaries
  {
    id: 'dict_1',
    moduleId: 'dictionaries',
    type: 'mcq',
    text: 'What symbols are used to create a dictionary?',
    options: ['[]', '()', '{}', '<>'],
    correctAnswerIndex: 2,
    explanation: 'Dictionaries use curly braces {}, while lists use square brackets [].'
  },
  {
    id: 'dict_2',
    moduleId: 'dictionaries',
    type: 'mcq',
    text: 'In the dictionary {"health": 100}, what is "health"?',
    options: ['The value', 'The key', 'The index', 'The type'],
    correctAnswerIndex: 1,
    explanation: 'Dictionaries store data in Key-Value pairs. "health" is the Key, and 100 is the Value.'
  },

  // Functions
  {
    id: 'func_1',
    moduleId: 'functions',
    type: 'mcq',
    text: 'Which keyword is used to create a function in Python?',
    options: ['function', 'create', 'def', 'make'],
    correctAnswerIndex: 2,
    explanation: 'You use "def" (which stands for define) to create a function.'
  },
  {
    id: 'func_2',
    moduleId: 'functions',
    type: 'mcq',
    text: 'What do we call the variables that you pass INTO a function?',
    options: ['Arguments / Parameters', 'Results', 'Returns', 'Globals'],
    correctAnswerIndex: 0,
    explanation: 'Data passed into a function are called arguments or parameters.'
  },

  // Modules
  {
    id: 'mod_1',
    moduleId: 'modules',
    type: 'mcq',
    text: "How do you bring someone else's module into your code?",
    options: ['bring module', 'use module', 'include module', 'import module'],
    correctAnswerIndex: 3,
    explanation: 'You use the "import" keyword to load a module (e.g., import random).'
  },

  // I/O
  {
    id: 'io_1',
    moduleId: 'io',
    type: 'mcq',
    text: 'Which function asks the user to type something?',
    options: ['ask()', 'input()', 'get()', 'print()'],
    correctAnswerIndex: 1,
    explanation: 'The input() function pauses the program and waits for the user to type an answer.'
  },

  // ---- CODING CHALLENGES ----
  {
    id: 'code_var_math',
    moduleId: 'math',
    type: 'code',
    text: 'Boss Battle: Variables & Math! Create a variable "coins" set to 50, and "bonus" set to 20. Then create a variable "total" which is the sum of coins and bonus.',
    initialCode: '# Write your code below!\n\n',
    validationCode: `
assert "coins" in globals(), "Error: You didn't create a variable called 'coins'"
assert coins == 50, "Error: The 'coins' variable should be set to 50"
assert "bonus" in globals(), "Error: You didn't create a variable called 'bonus'"
assert bonus == 20, "Error: The 'bonus' variable should be set to 20"
assert "total" in globals(), "Error: You didn't create a variable called 'total'"
assert total == 70, "Error: 'total' should be the sum of coins and bonus"
`,
    successMessage: 'Perfect! You created and manipulated variables correctly!'
  },
  {
    id: 'code_list_loop',
    moduleId: 'loops',
    type: 'code',
    text: 'Boss Battle: Lists & Loops! You are given an empty list "backpack". Use the .append() method to add "potion" and "map". Then write a FOR loop that iterates 3 times and appends "gold" to the backpack.',
    initialCode: 'backpack = []\n\n# Your code here:\n',
    validationCode: `
assert "backpack" in globals(), "Error: Don't remove the backpack variable!"
assert "potion" in backpack, "Error: You need to append 'potion' to the backpack."
assert "map" in backpack, "Error: You need to append 'map' to the backpack."
gold_count = backpack.count("gold")
assert gold_count == 3, f"Error: You should have 3 'gold' in the backpack, but found {gold_count}."
`,
    successMessage: 'Awesome! You successfully combined lists and loops.'
  },
  {
    id: 'code_func_cond',
    moduleId: 'functions',
    type: 'code',
    text: 'Final Boss: Functions & Conditionals! Define a function called "check_level" that takes one parameter "xp". If xp is greater than or equal to 100, return "Level Up". Otherwise, return "Keep Grinding".',
    initialCode: '# Define your function here:\n\n',
    validationCode: `
assert "check_level" in globals(), "Error: You didn't create a function called 'check_level'"
assert callable(check_level), "Error: 'check_level' must be a function"
assert check_level(150) == "Level Up", "Error: The function should return 'Level Up' when xp >= 100"
assert check_level(100) == "Level Up", "Error: The function should return 'Level Up' when xp = 100"
assert check_level(50) == "Keep Grinding", "Error: The function should return 'Keep Grinding' when xp < 100"
`,
    successMessage: 'Incredible! You wrote a complex function with conditional logic!'
  }
];
