# Linked Lists

A singly linked list implemented in plain JavaScript using factory functions (no classes), built as a learning exercise and covered by a Jest test suite.

## Features

- Singly linked list with `head` and `tail` references
- Factory-function design: `createLinkedList()` and `createNode()`
- Constant-time `append`, `prepend` and `pop`
- Index-based access, search, insertion and removal
- Unit tests written with [Jest](https://jestjs.io/)

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

### Installation

```bash
git clone https://github.com/Donutelo/Linked-Lists.git
cd Linked-Lists
npm install
```

### Running the tests

```bash
npm test
```

To re-run the tests automatically while you edit the code:

```bash
npm run watch
```

## Usage

```js
const createLinkedList = require("./LinkedList.js");

const list = createLinkedList("my list");

list.append("b");
list.append("c");
list.prepend("a");

list.toString();        // prints: ( a ) -> ( b ) -> ( c ) -> null
list.size();            // 3
list.getHead();         // "a"
list.getTail();         // "c"
list.at(1);             // "b"
list.contains("c");     // true
list.findIndex("c");    // 2

list.insertAt(1, "x", "y");
list.toString();        // prints: ( a ) -> ( x ) -> ( y ) -> ( b ) -> ( c ) -> null

list.removeAt(2);
list.pop();             // "a"
```

## API

| Method | Description | Returns | Complexity |
|---|---|---|---|
| `append(value)` | Adds a node at the end of the list | `undefined` | O(1) |
| `prepend(value)` | Adds a node at the start of the list | `undefined` | O(1) |
| `size()` | Counts the nodes in the list | `number` | O(n) |
| `getHead()` | Value of the first node | value or `undefined` if empty | O(1) |
| `getTail()` | Value of the last node | value or `undefined` if empty | O(1) |
| `at(index)` | Value of the node at `index` | value or `undefined` if out of range or invalid | O(n) |
| `pop()` | Removes the first node | its value, or `undefined` if empty | O(1) |
| `contains(value)` | Checks whether a value is in the list (strict equality) | `boolean` | O(n) |
| `findIndex(value)` | Index of the first node with that value | `number`, or `-1` if not found | O(n) |
| `toString()` | Prints the list as `( a ) -> ( b ) -> null` using `console.log` | `""` if empty, otherwise `undefined` | O(n) |
| `insertAt(index, ...values)` | Inserts one or more values starting at `index` | `undefined` | O(n) |
| `removeAt(index)` | Removes the node at `index` | `undefined` | O(n) |

### Errors

`insertAt` and `removeAt` throw:

- `RangeError("Value out of range")` when the index is outside the list
- `TypeError("Index must be a integer")` when the index is not an integer

## Project structure

```
Linked-Lists/
├── LinkedList.js        # Linked list implementation
├── LinkedList.spec.js   # Jest test suite
├── package.json
└── README.md
```

## What I practiced

- Manipulating node references (`nextNode`) without arrays
- Keeping `head` and `tail` consistent after every operation
- Handling edge cases: empty list, single-node list, first and last positions
- Writing tests first for each behavior

## License

This project is for educational purposes.
