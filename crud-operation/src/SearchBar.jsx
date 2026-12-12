

function SearchBar({search, setSearch}){

    return(

        <input type="text" className="searchbox" placeholder="Search by name, location and purchaseId..." name="searchtxt" value={search}
        onChange={(e)=>setSearch(e.target.value)} />


    )
}

export default SearchBar