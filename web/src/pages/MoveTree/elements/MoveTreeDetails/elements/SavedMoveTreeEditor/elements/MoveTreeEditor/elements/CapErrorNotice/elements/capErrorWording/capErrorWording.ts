type CapErrorWording = { title: string; advice?: string };

const NEW_TREE = 'Create a new move tree to add more.';

// Every cap raises the same code, so only the message tells them apart.
export function capErrorWording(message: string): CapErrorWording {
  if (message.includes('1000 lines'))
    return {
      title: 'A move tree can have at most 1000 lines',
      advice: NEW_TREE,
    };
  if (message.includes('600 plies'))
    return { title: 'A line can be at most 300 moves long' };
  if (message.includes('512 KB'))
    return { title: 'This move tree is full', advice: NEW_TREE };
  return { title: message };
}
