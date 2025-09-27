// * Fetch data from a public API (e.g., JSONPlaceholder) with `fetch` + `async/await`.


async function getData(){
    try{
        let response = await fetch("https://my-json-server.typicode.com/typicode/demo/posts")

    let data = await response.json();
    console.log(data);
    } catch(error){
        console.log("error dari",error)
    }
}

getData()