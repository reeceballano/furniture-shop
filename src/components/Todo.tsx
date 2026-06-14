import { type Todo as TodoType } from '../constants/type'


function Todo({ todo }: {todo: TodoType}) {
    const { id, title, completed, description, author, slug } = todo;
    return (
        <div className='border-b border-gray-100 py-3 my-3'>
            <div>
                {JSON.stringify(completed)}
                {id}: {title}
            </div>
            <small>Author: {author}</small>
            <p>{description}</p>
        </div>
    )
}

export default Todo
