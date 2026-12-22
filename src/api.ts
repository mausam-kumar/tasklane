// A fake server: it answers after 800 milliseconds.
export async function saveLike() {
  await new Promise(resolve => setTimeout(resolve, 800))
  console.log('like saved')
}
