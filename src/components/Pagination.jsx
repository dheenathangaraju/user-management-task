const Pagination=({page,setPage,totalPages})=>{
    return(
        <div>
            <button disabled={page===1} onClick={()=>setPage(page-1)}>Previous</button>
            page{page}/{totalPages}
            <button disabled={page===totalPages} onClick={()=>setPage(page+1)}>Next</button>

        </div>
    )
}
export default Pagination;