import React from 'react'
import MacWindow from './MacWindow'
import githubData from '../../assets/github.json'
import './github.scss'

const GitCard = ({data = {id:1,image:'',title:'',description:'',tags:[],repolink:'',demolink:''}})=>{
    return <div className="card">
        <img src={data.image} alt="" />
        <h1>{data.title}</h1>
        <p className='desc'>{data.description}</p>
        <div className="tags">
            {data.tags.map((tag,id) => <p key={id} className='tag'>{tag}</p>)}
        </div>
        <div className="urls">
            <a href={data.repolink}>Repository</a>
            {data.demolink && <a href={data.demolink}>Demo Link</a>}
        </div>
    </div>
}

const Github = ({windowName, setWindowState}) => {
  return (
    <MacWindow windowName={windowName} setWindowState={setWindowState}>
        <div className="cards">
            {githubData.map((project, id)=>{
                return <GitCard key={id} data={project}/>
            })}
        </div>
    </MacWindow>
  )
}

export default Github
