function DisplayTasks({ tasks, onToggle, onDelete }) {

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-3 m-auto">
            <ul className="list-group">{

              tasks.map(task => <li className="list-group-item d-flex justify-content-around" key={task.id}>
                <div>
                  <input type="checkbox" className="form-check-input" checked={task.ischecked} onChange={() => onToggle(task.id)} />
                  <span className={`h5 mx-2 ${task.ischecked ? 'text-danger text-decoration-line-through' : 'text-success'}`}>{task.inputtext} </span> <br />
                  <span className={`mx-2 ${task.ischecked ? 'text-danger' : 'text-success'}`}>{task.dis} </span> <br />
                  <span className={`h6 mx-2 ${task.ischecked ? 'text-danger' : 'text-success'}`}>Created on : {task.createdOn}</span>

                </div>
                <div>
                  <button className="btn btn-warning " onClick={() => onDelete(task.id)}>Delete</button>
                </div>
              </li>
              )
            }

            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export default DisplayTasks
