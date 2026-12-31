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
  ['Binary trees', 20, 32],
  ['Binary search trees', 0, 15],
  ['Heaps', 0, 20],
  ['Graphs', 0, 46],
  ['Dynamic programming', 0, 53],
  ['Tries', 0, 7],
  ['Strings, advanced', 1, 9],
  ['Maths', 2, 3],
]

export const current = 'Binary trees'

// What I have solved in the current topic, in the order of the sheet
export const solved: { name: string; href?: string }[] = [
  { name: 'Introduction' },
  { name: 'Preorder traversal' },
  { name: 'Inorder traversal' },
  { name: 'Postorder traversal' },
  { name: 'All three in one pass' },
  { name: 'Level order traversal' },
  { name: 'Maximum depth', href: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
  { name: 'Balanced binary tree', href: 'https://leetcode.com/problems/balanced-binary-tree/' },
  { name: 'Diameter', href: 'https://leetcode.com/problems/diameter-of-binary-tree/' },
  { name: 'Maximum path sum', href: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
  { name: 'Identical trees', href: 'https://leetcode.com/problems/same-tree/' },
  { name: 'Symmetric tree', href: 'https://leetcode.com/problems/symmetric-tree/' },
  { name: 'Children sum' },
  { name: 'Zigzag level order', href: 'https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/' },
  { name: 'Boundary traversal', href: 'https://www.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1' },
  { name: 'Vertical order traversal', href: 'https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/' },
  { name: 'Top view', href: 'https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1' },
  { name: 'Bottom view', href: 'https://www.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1' },
  { name: 'Right and left view', href: 'https://leetcode.com/problems/binary-tree-right-side-view/' },
  { name: 'Root to leaf paths', href: 'https://www.geeksforgeeks.org/problems/root-to-leaf-paths/1' },
]
