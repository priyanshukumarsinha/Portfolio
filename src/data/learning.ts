export const goal = "Striver's A2Z sheet"

// Topics in the order of the sheet: [name, done, total]
export const topics: [string, number, number][] = [
  ['Beginner problems', 73, 83],
  ['Sorting', 7, 7],
  ['Arrays', 30, 32],
  ['Hashing', 5, 6],
  ['Binary search', 30, 32],
  ['Strings, basic', 4, 7],
  ['Recursion', 1, 22],
  ['Linked lists', 21, 49],
  ['Bit manipulation', 12, 14],
  ['Greedy', 0, 14],
  ['Sliding window', 0, 13],
  ['Stacks and queues', 25, 31],
  ['Binary trees', 15, 32],
  ['Binary search trees', 0, 15],
  ['Heaps', 0, 20],
  ['Graphs', 0, 46],
  ['Dynamic programming', 0, 53],
  ['Tries', 0, 7],
  ['Strings, advanced', 1, 9],
  ['Maths', 2, 3],
]

export const current = 'Binary trees'

// What I have solved in the current topic, and the one idea I want to remember
export const solved: { name: string; idea: string; href?: string }[] = [
  { name: 'Preorder traversal', idea: 'The node first, then left, then right.' },
  { name: 'Inorder traversal', idea: 'Left, then the node, then right.' },
  { name: 'Postorder traversal', idea: 'Left, right, and the node last.' },
  { name: 'All three in one pass', idea: 'Save a number with each node. It says how many times you have been there.' },
  { name: 'Level order traversal', idea: 'A queue, and the size saved before each level starts.' },
  { name: 'Maximum depth', idea: 'The deeper side, plus one.', href: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
  { name: 'Balanced binary tree', idea: 'Return -1 as soon as one side fails, so nothing is counted twice.', href: 'https://leetcode.com/problems/balanced-binary-tree/' },
  { name: 'Diameter', idea: 'Save left plus right, but return only the depth.', href: 'https://leetcode.com/problems/diameter-of-binary-tree/' },
  { name: 'Maximum path sum', idea: 'A path can bend at a node, but the parent can use only one side.', href: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
  { name: 'Identical trees', idea: 'Check for missing nodes before you compare values.', href: 'https://leetcode.com/problems/same-tree/' },
  { name: 'Symmetric tree', idea: 'Compare the outer pair, then the inner pair.', href: 'https://leetcode.com/problems/symmetric-tree/' },
  { name: 'Children sum', idea: 'A missing child counts as zero, and a leaf always passes.' },
  { name: 'Zigzag level order', idea: 'Level order, with every second level filled from the back.', href: 'https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/' },
  { name: 'Boundary traversal', idea: 'Left edge down, leaves across, right edge up. Leaves belong to one group only.', href: 'https://www.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1' },
]
