import { useReducer } from "react"


const reduce = (state, action) => {

    if (action.type === "delete") {
        const newpersons = state.data.filter(s => s.id !== action.payload)
        return {
            ...state,
            data:newpersons,
            lenght:newpersons.length
        }
    }

    return state;

}
const UseReduce = () => {

    const initialState = {
        data: [{
            id: 1,
            firstName: "vishnu",
            gmail: "bvishnu123vardhan@gmail.com"
        },
        {
            id: 2,
            firstName: "eva",
            gmail: "eva@gmail.com"
        }],
        lenght: 2
    }

    const [state, dispatch] = useReducer(reduce, initialState)

    const handleDelete = (id) => {
        dispatch({
            type: "delete",
            payload: id
        })
    }


    return (
        <div>
            <h1>Current Users length: {state.lenght}</h1>
            {
                state.data.map(each => {
                    const { id, firstName, gmail } = each
                    return (
                        <div key={id}>
                            <h1>{firstName}</h1>
                            <h2>{gmail}</h2>
                            <button onClick={() => handleDelete(id)}>delete</button>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default UseReduce