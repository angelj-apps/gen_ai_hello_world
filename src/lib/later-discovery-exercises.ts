import type { DiscoveryExercise } from "./discovery-exercises";

/** Temporary discovery problems for Wave 2–8 skills. */
export const LATER_DISCOVERY_BY_SKILL: Record<string, DiscoveryExercise> = {
  list_slice: {
    skillId: "list_slice",
    prompt: "Get the first three stops on this route.",
    starterCode: 'route = ["Home", "Library", "Cafe", "Gym", "Park"]',
  },
  list_update: {
    skillId: "list_update",
    prompt: 'Change the second seat to "Ava".',
    starterCode: 'seats = ["Noah", "Mia", "Leo"]',
  },
  tuple_create: {
    skillId: "tuple_create",
    prompt: "Store a map pin as a latitude and longitude pair that should stay fixed.",
    starterCode: "latitude = 40.81\nlongitude = -73.96",
  },
  tuple_unpack: {
    skillId: "tuple_unpack",
    prompt: "Unpack this RGB color into red, green, and blue names.",
    starterCode: "color = (18, 120, 96)",
  },
  dict_create: {
    skillId: "dict_create",
    prompt: "Store a cafe menu with latte at 5 and tea at 3.",
    starterCode: "",
  },
  dict_lookup: {
    skillId: "dict_lookup",
    prompt: 'Find the price of "latte" on this menu.',
    starterCode: 'menu = {"latte": 5, "tea": 3, "mocha": 6}',
  },
  set_create: {
    skillId: "set_create",
    prompt: "Keep only the unique course codes from this signup list.",
    starterCode: 'signups = ["CS101", "CS220", "CS101", "MA180", "CS220"]',
  },
  set_membership: {
    skillId: "set_membership",
    prompt: 'Check whether "A12" is in the set of valid room codes.',
    starterCode: 'rooms = {"A12", "B04", "C19"}',
  },
  list_comprehension: {
    skillId: "list_comprehension",
    prompt: "Build a list of each price after adding a $2 fee.",
    starterCode: "prices = [4, 7, 3, 9]",
  },
  filtered_comprehension: {
    skillId: "filtered_comprehension",
    prompt: "Keep only the scores that are 70 or higher.",
    starterCode: "scores = [64, 88, 71, 59, 93]",
  },
  function_define: {
    skillId: "function_define",
    prompt: 'Write a function named greet that prints "Hello from the lab". Then call it.',
    starterCode: "",
  },
  function_return: {
    skillId: "function_return",
    prompt: "Write a function that returns the area of a rectangle, then print area(4, 6).",
    starterCode: "",
  },
  builtin_sum: {
    skillId: "builtin_sum",
    prompt: "Add up these daily step counts.",
    starterCode: "steps = [4200, 6100, 5800, 7300]",
  },
  builtin_sorted: {
    skillId: "builtin_sorted",
    prompt: "Make a sorted copy of these race times without changing the original list.",
    starterCode: "times = [14.2, 12.8, 13.5, 12.1]",
  },
  debug_trace: {
    skillId: "debug_trace",
    prompt:
      "This total should be 12, but it is wrong. Print total after each step, then fix the bug.",
    starterCode: "total = 4\ntotal = total + 3\ntotal = total - 1\nprint(total)",
  },
  try_except: {
    skillId: "try_except",
    prompt:
      'Try to convert "12a" to an integer. If that fails, print "invalid" instead of crashing.',
    starterCode: 'raw = "12a"',
  },
  mutation_behavior: {
    skillId: "mutation_behavior",
    prompt:
      "Append \"milk\" to cart. Then print cart and also print whether the original list changed.",
    starterCode: 'cart = ["bread", "eggs"]',
  },
  copy_behavior: {
    skillId: "copy_behavior",
    prompt:
      'Make an independent copy of roster, append "Sam" to the copy, and leave roster unchanged.',
    starterCode: 'roster = ["Kim", "Omar"]',
  },
  pattern_filter: {
    skillId: "pattern_filter",
    prompt: "Build a list of orders that are at least $20.",
    starterCode: "orders = [12, 25, 18, 40, 9]",
  },
  pattern_transform: {
    skillId: "pattern_transform",
    prompt: "Convert each Celsius temperature to Fahrenheit with F = C * 9/5 + 32.",
    starterCode: "celsius = [0, 20, 37]",
  },
  pattern_frequency: {
    skillId: "pattern_frequency",
    prompt: "Count how many times each vote appears.",
    starterCode: 'votes = ["yes", "no", "yes", "yes", "no"]',
  },
  pattern_seen: {
    skillId: "pattern_seen",
    prompt: "Print only the first time each name appears, in order.",
    starterCode: 'names = ["Ada", "Lin", "Ada", "Omar", "Lin"]',
  },
  pattern_stack: {
    skillId: "pattern_stack",
    prompt:
      "Pages were opened in this order. Undo the last two pages and print the page now on top.",
    starterCode: 'history = ["Inbox", "Drafts", "Report", "Settings"]',
  },
  pattern_queue: {
    skillId: "pattern_queue",
    prompt: "Serve the first two people in line and print who is served each time.",
    starterCode: 'line = ["Priya", "Jon", "Mei", "Chris"]',
  },
  pattern_two_pointers: {
    skillId: "pattern_two_pointers",
    prompt:
      "Check whether this list reads the same forwards and backwards by comparing ends inward.",
    starterCode: "values = [3, 1, 4, 1, 3]",
  },
  pattern_sliding_window: {
    skillId: "pattern_sliding_window",
    prompt: "Find the largest sum of any 3 neighboring daily sales.",
    starterCode: "sales = [4, 2, 7, 1, 8, 3]",
  },
  sort_key: {
    skillId: "sort_key",
    prompt: "Sort these players by score, highest first, without changing the original list.",
    starterCode:
      'players = [("Nia", 12), ("Omar", 19), ("Bea", 15)]',
  },
  sort_descending: {
    skillId: "sort_descending",
    prompt: "Sort these bid amounts from largest to smallest.",
    starterCode: "bids = [40, 75, 55, 90, 20]",
  },
  binary_search: {
    skillId: "binary_search",
    prompt: "Find the index of 23 in this sorted list by repeatedly checking the middle.",
    starterCode: "ids = [4, 9, 15, 23, 31, 42]",
  },
  search_boundary: {
    skillId: "search_boundary",
    prompt: "Find the first temperature that is at least 70.",
    starterCode: "temps = [61, 64, 68, 70, 72, 75]",
  },
  interval_overlap: {
    skillId: "interval_overlap",
    prompt: "Check whether meeting A (9 to 11) overlaps meeting B (10 to 12).",
    starterCode: "a_start = 9\na_end = 11\nb_start = 10\nb_end = 12",
  },
  interval_merge: {
    skillId: "interval_merge",
    prompt: "Merge these busy ranges into as few ranges as possible.",
    starterCode: "busy = [(1, 3), (2, 6), (8, 10), (9, 12)]",
  },
  recursion_base: {
    skillId: "recursion_base",
    prompt: "Write countdown(n) so it prints n down to 1 and stops at 0. Call countdown(4).",
    starterCode: "",
  },
  recursion_call: {
    skillId: "recursion_call",
    prompt: "Write factorial(n) using a smaller recursive call. Print factorial(5).",
    starterCode: "",
  },
  tree_traverse: {
    skillId: "tree_traverse",
    prompt: "Print every value in this tree, visiting left before right.",
    starterCode:
      'tree = {"value": 8, "left": {"value": 3, "left": None, "right": None}, "right": {"value": 10, "left": None, "right": None}}',
  },
  bst_search: {
    skillId: "bst_search",
    prompt: "Search this binary search tree for 10 and print True if it is present.",
    starterCode:
      'tree = {"value": 8, "left": {"value": 3, "left": None, "right": None}, "right": {"value": 10, "left": None, "right": None}}',
  },
  heap_push: {
    skillId: "heap_push",
    prompt: "Push these wait times into a min-heap so the smallest wait is always ready first.",
    starterCode: "import heapq\nwaits = [7, 2, 5, 1]\nheap = []",
  },
  heap_pop: {
    skillId: "heap_pop",
    prompt: "Pop the next two shortest jobs from this min-heap and print them.",
    starterCode: "import heapq\nheap = [1, 3, 2, 8, 5]\nheapq.heapify(heap)",
  },
  graph_adjacency: {
    skillId: "graph_adjacency",
    prompt:
      'Store a campus map where Library connects to Cafe and Lab, and Cafe connects to Gym.',
    starterCode: "",
  },
  graph_neighbors: {
    skillId: "graph_neighbors",
    prompt: 'Print the neighbors of "Cafe".',
    starterCode:
      'campus = {"Library": ["Cafe", "Lab"], "Cafe": ["Library", "Gym"], "Lab": ["Library"], "Gym": ["Cafe"]}',
  },
  bfs_visit: {
    skillId: "bfs_visit",
    prompt: 'Visit this graph from "Library" level by level and print the visit order.',
    starterCode:
      'campus = {"Library": ["Cafe", "Lab"], "Cafe": ["Library", "Gym"], "Lab": ["Library"], "Gym": ["Cafe"]}',
  },
  dfs_visit: {
    skillId: "dfs_visit",
    prompt: 'Visit this graph from "Library" by going as deep as possible and print the visit order.',
    starterCode:
      'campus = {"Library": ["Cafe", "Lab"], "Cafe": ["Library", "Gym"], "Lab": ["Library"], "Gym": ["Cafe"]}',
  },
  topo_order: {
    skillId: "topo_order",
    prompt:
      "Print a valid order for these course dependencies: CS2 needs CS1, and CS3 needs CS2.",
    starterCode:
      'needs = {"CS1": [], "CS2": ["CS1"], "CS3": ["CS2"]}',
  },
  shortest_path: {
    skillId: "shortest_path",
    prompt: 'Find the fewest hops from "Home" to "Gym" and print that distance.',
    starterCode:
      'paths = {"Home": ["Park", "Store"], "Park": ["Home", "Gym"], "Store": ["Home"], "Gym": ["Park"]}',
  },
  backtrack_choices: {
    skillId: "backtrack_choices",
    prompt:
      "List every 2-letter code you can make from A, B, and C with no repeated letter. Undo a letter after trying it.",
    starterCode: 'letters = ["A", "B", "C"]',
  },
  greedy_choice: {
    skillId: "greedy_choice",
    prompt:
      "You can take 3 snacks. Always pick the highest remaining calorie snack and print the total.",
    starterCode: "calories = [120, 80, 200, 50, 150]",
  },
  memoize: {
    skillId: "memoize",
    prompt:
      "Compute the 10th Fibonacci number, reusing answers you already computed.",
    starterCode: "",
  },
  tabulate: {
    skillId: "tabulate",
    prompt:
      "A climber can take 1 or 2 steps. Fill a table of how many ways to reach step 6.",
    starterCode: "n = 6",
  },
  complexity_compare: {
    skillId: "complexity_compare",
    prompt:
      "Count how many comparisons the nested loop makes for this list, then print that count.",
    starterCode: "items = [3, 1, 4, 1, 5]",
  },
  mixed_assess: {
    skillId: "mixed_assess",
    prompt:
      "Return the first repeated receipt id. If every id is unique, return None.",
    starterCode: "receipts = [104, 220, 118, 220, 301]",
  },
};
