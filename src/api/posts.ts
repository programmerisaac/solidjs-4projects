// src/api/posts.ts

/**
 * FUNCTION DEFINITION
 * - async: Indicates this function performs operations that take time (like a network request)
 * and will return a Promise.
 * - title: string: The input argument (the post text).
 * - Promise<{...}>: TypeScript syntax defining what this function returns on success
 * (a dictionary object with an ID and a title).
 */
export async function savePost(title: string): Promise<{id: string; title: string}> {

  /**
   * 1. SIMULATE NETWORK LATENCY
   * In the real world, hitting a Django view takes time (DNS, handshake, DB save).
   * - new Promise: Creates a generic async task.
   * - setTimeout(r, 1000): Tells the task to finish (resolve) after 1000ms (1 second).
   * - await: Pauses code execution on this line for 1 second before moving to the next line.
   */
  await new Promise(r => setTimeout(r, 1000));

  /**
   * 2. SIMULATE SERVER ERRORS
   * This tests your "Optimistic UI" rollback logic from the previous file.
   * - Math.random(): Returns a number between 0.0 and 1.0.
   * - < 0.2: There is a 20% chance this condition is true.
   * - throw new Error: Mimics a Django 500 Server Error or 400 Bad Request.
   */
  if (Math.random() < 0.2) throw new Error('Random fake error');

  /**
   * 3. RETURN SUCCESS
   * If the code reaches here, the "request" succeeded.
   * - id: String(Date.now()): Generates a fake database ID based on the current timestamp.
   * (In Django, this would be the `pk` returned by the serializer).
   * - title: We simply return the title the user sent us.
   */
  return {id: String(Date.now()), title};
}

