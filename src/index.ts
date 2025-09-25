type Handle = () => Promise<string>

const fullName: string = 'Hello World'
console.log(fullName)

const handle: Handle = () => Promise.resolve(fullName)
// handle().then((res) => {
//   console.log(res)
// })

const person: { name: string } = { name: fullName }

handle().then(console.log)
