const createLinkedList = require("./LinkedList.js");

describe("Append and prepend is working", () => {
  let list = createLinkedList("test");

  test("Append is appending", () => {
    list.append("a");
    expect(list.tail.value).toBe("a");
  });

  test("Prepend is prepending", () => {
    list.prepend("c");
    expect(list.head.value).toBe("c");
  });

  test("Append is appending at the end", () => {
    list.append("b");
    expect(list.tail.value).toBe("b");
  });
});

describe("Linked list size", () => {
  let list = createLinkedList("test");

  test("Return a empty linked list right size", () => {
    expect(list.size()).toBe(0);
  });

  test("Return a not empty linked list right size", () => {
    list.append("a");
    expect(list.size()).toBe(1);
  });

  test("Return another not empty linked list right size", () => {
    list.append("a");
    list.append("a");
    expect(list.size()).toBe(3);
  });
});

describe("Head and tail is referencing the head and tail", () => {
  let list = createLinkedList("test");

  test("The head is referencing the head in a empty list", () => {
    expect(list.getHead()).toBe(undefined);
  });

  test("The tail is referecing the tail in a empty list", () => {
    expect(list.getTail()).toBe(undefined);
  });

  test("The head is referencing the head", () => {
    list.prepend("a");
    expect(list.getHead()).toBe("a");
  });

  test("The tail is referecing the tail", () => {
    list.append("b");
    expect(list.getTail()).toBe("b");
  });
});

describe("Return the node value at n index", () => {
  let list = createLinkedList("test");

  test("Return the node value at 0 index in a empty list", () => {
    expect(list.at(0)).toBe(undefined);
  });

  test("Return the node value at 1 index in a empty list", () => {
    expect(list.at(1)).toBe(undefined);
  });
});

describe("Pop the head and return it's value", () => {
  let list = createLinkedList("test");

  test("Pop works in an empty list", () => {
    expect(list.pop()).toBe(undefined);
  });

  test("Pop works in an one item linked list", () => {
    list.prepend("a");
    expect(list.pop()).toBe("a");
    expect(list.getHead()).toBe(undefined);
    expect(list.getTail()).toBe(undefined);
  });

  test("Pop removes correctly the head", () => {
    list.prepend("a");
    list.prepend("b");

    expect(list.pop()).toBe("b");
    expect(list.getHead()).toBe("a");
    expect(list.size()).toBe(1);
  });
});

describe("Contains confirm if x value is in the list or not", () => {
  let list = createLinkedList("test");

  test("If the list is empty returns false", () => {
    expect(list.contains("")).toBe(false);
    expect(list.contains("a")).toBe(false);
    expect(list.contains(1)).toBe(false);
    expect(list.contains(null)).toBe(false);
    expect(list.contains(undefined)).toBe(false);
  });

  test("If the value is not in the list returns false", () => {
    list.append("a");
    expect(list.contains(1)).toBe(false);
  });

  test("If the value is in the list returns true", () => {
    expect(list.contains("a")).toBe(true);
  });

  test("If the value is in the end of the list returns true", () => {
    list.append("a");
    list.append("a");
    list.append("a");
    list.append("a");
    list.append("a");
    list.append("a");
    list.append("b");
    expect(list.contains("b")).toBe(true);
  });
});

describe("Find the right index of x value in the list", () => {
  let list = createLinkedList("test");

  test("If the list is empty returns -1", () => {
    expect(list.findIndex()).toBe(-1);
    expect(list.findIndex(0)).toBe(-1);
    expect(list.findIndex(undefined)).toBe(-1);
  });

  test("If the value is not found returns -1", () => {
    expect(list.findIndex("a")).toBe(-1);
    expect(list.findIndex("c")).toBe(-1);
  });

  test("If the value is in the first node returns 0", () => {
    list.append("a");
    expect(list.findIndex("a")).toBe(0);
  });

  test("If the value is in the third node, returns 2", () => {
    list.append("a");
    list.append("b");
    expect(list.findIndex("b")).toBe(2);
  });

  test("If the same value occurs more than once, return the index of its first occurrence", () => {
    expect(list.findIndex("a")).toBe(0);
  });
});

describe("Print the nodes as a string in the format: ( value ) -> ( value ) -> null", () => {
  let list;
  let logSpy;

  beforeEach(() => {
    list = createLinkedList("test");
    logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  test("If the list is empty, returns an empty string", () => {
    expect(list.toString()).toBe("");
  });

  test("Print the list correctly if there is only one node", () => {
    list.append("a");
    list.toString();

    expect(logSpy).toHaveBeenCalledWith("( a ) -> null");
  });

  test("Print the list correctly if there is more than one node", () => {
    list.append("a");
    list.append("a");
    list.append("a");
    list.append("a");
    list.append("a");
    list.toString();

    expect(logSpy).toHaveBeenCalledWith(
      "( a ) -> ( a ) -> ( a ) -> ( a ) -> ( a ) -> null",
    );
  });
});

describe("Insert x at the n index", () => {
  let list;
  let logSpy;

  beforeEach(() => {
    list = createLinkedList("test");
    logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  test("If the method is called with an index out of bounds", () => {
    expect(() => list.insertAt(-1, 0)).toThrow("Value out of range");
    expect(() => list.insertAt(Infinity, 0)).toThrow("Value out of range");
  });

  test("If the method is called with an index not integer", () => {
    expect(() => list.insertAt("a", 0)).toThrow("Index must be a integer");
  });

  test("If the method is called with an index equal to 0", () => {
    list.append("a");
    list.insertAt(0, "b");
    list.toString();

    expect(logSpy).toHaveBeenCalledWith("( b ) -> ( a ) -> null");
  });

  test("If the method is called with an index greater than 0", () => {
    list.append("a");
    list.append("b");
    list.append("c");
    list.insertAt(2, "0");
    list.toString();

    expect(logSpy).toHaveBeenCalledWith(
      "( a ) -> ( b ) -> ( 0 ) -> ( c ) -> null",
    );
  });

  test("If the method is called with multiples values", () => {
    list.append("a");
    list.append("b");
    list.insertAt(0, "1", "2");
    list.toString();

    expect(logSpy).toHaveBeenCalledWith(
      "( 1 ) -> ( 2 ) -> ( a ) -> ( b ) -> null",
    );
  });
});

describe("Remove x at the n index", () => {
  let list;
  let logSpy;

  beforeEach(() => {
    list = createLinkedList("test");
    logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  test("If the method is called with an index out of bounds", () => {
    expect(() => list.removeAt(-1)).toThrow("Value out of range");
    expect(() => list.insertAt(Infinity)).toThrow("Value out of range");
  });

  test("If the method is called with an index not integer", () => {
    expect(() => list.insertAt("a")).toThrow("Index must be a integer");
  });

  test("If the list has only one node", () => {
    list.append("a");
    list.removeAt(0);

    expect(list.size()).toBe(0);
  });

  test("If the node to be remove is the last one", () => {
    list.append("a");
    list.append("b");
    list.append("c");
    list.removeAt(2);
    list.toString();

    expect(logSpy).toHaveBeenCalledWith("( a ) -> ( b ) -> null");
  });

  test("If the node to be remove is the middle", () => {
    list.append("a");
    list.append("b");
    list.append("c");
    list.removeAt(1);
    list.toString();

    expect(logSpy).toHaveBeenCalledWith("( a ) -> ( c ) -> null");
  });

  test("If the node to be remove is the first", () => {
    list.append("a");
    list.append("b");
    list.append("c");
    list.removeAt(0);
    list.toString();

    expect(logSpy).toHaveBeenCalledWith("( b ) -> ( c ) -> null");
  });
});
