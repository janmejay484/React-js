import React from 'react'
import Person from './Person';

function NameList() {
    const persons=[
        {
            id:1,
            name:"bruce",
            age:30,
            skill:"React"
        },
        {
            id:2,
            name:"clark",
            age:25,
            skill:"Angular"
        },
        {
            id:3,
            name:"diana",
            age:28,
            skill:"Vue"
        }
    ]
    const personList=persons.map(person=><Person key={person.id } person={person}/>);
   // key props is used to identify unique elements to resolve the issue of each child in a list should have a unique "key" prop
    
  return (
    <div>
        {/* <h1>{names[0]}</h1>
        <h1>{names[1]}</h1>
        <h1>{names[2]}</h1> */}

        {
            personList
        }
    </div>
  )
}

export default NameList


