import React from 'react'
import Form from "next/form";
import SearchReset from "@/components/SearchReset";
import {Search} from "lucide-react";

const SearchComp = ({query}: {query?: string
}) => {

    return (
        <Form action="/" scroll={false} className="search-form">
            <input name="query" defaultValue={query} className="search-input" placeholder="Search Startups"/>
            <div className="flex gap-2">
                { query && <SearchReset /> }
                <button type="submit" className="search-btn text-black">
                    <Search className="size-6" />
                </button>
            </div>
        </Form>
    )
}
export default SearchComp
