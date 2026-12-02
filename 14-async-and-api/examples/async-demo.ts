export {};

function wait(milliseconds: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}

async function loadMessage(): Promise<string> {
  await wait(300);
  return "Data loaded successfully";
}

async function main(): Promise<void> {
  try {
    const message = await loadMessage();
    console.log(message);
  } catch (error: unknown) {
    console.error(error);
  }
}

void main();
