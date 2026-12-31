import { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import { Search } from "lucide-react";

function SearchBar() {
    const [search, setSearch] = useState('')
    const navigate = useNavigate()

    function handleSearch(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const searchTerm = search.trim()

        if (!searchTerm) return

        navigate(`/vagas$search=${encodeURIComponent(searchTerm)}`)
    }
    
    return (
        <form onSubmit={handleSearch} className="flex w-full max-w-2xl gap-2 rounded-xl bg-white p-2 shadow-lg">
            <input type="text" 
            value={search} 
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Ex: Desenvolvedor Java, Frontend, Python..."
            className="min-w-0 flex-1 px-4 py-3 text-gray-800 outline-none"
            />
            <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
                <Search size={18}>
                    Buscar
                </Search>
            </button>
        </form>

    )
}

export default SearchBar