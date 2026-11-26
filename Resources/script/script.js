async  function loadData() {
    const RESPONSE = await fetch("")
    console.log(await RESPONSE.json())
}

await loadData() 