const teamCount = document.getElementById('teamCount')
const playerNames = document.getElementById('playerNames')
const genType = document.getElementById('genType')
const addBtn = document.getElementById('addBtn')
const resetBtn = document.getElementById('resetBtn')
const output = document.getElementById('output')


addBtn.addEventListener('click', function(){

    output.innerHTML = "" 

    let numTeams = parseInt(teamCount.value)
    let names = playerNames.value.split(',').map(n => n.trim()).filter(n => n!="")

//validation
 
if(!numTeams){
    output.textContent = "please enter a team count"
    return
}

if(numTeams <= 0){
    output.textContent = "team count must be greater than 0"
    return
}

if(names.length == 0){
    output.textContent = "please enter player names"
    return
}

if(numTeams > names.length){
    output.textContent = "teams must be <= number of players"
    return
}



for(let n of names){

    if(!/^(?=.*[a-zA-Z])[a-zA-Z0-9]+$/.test(n))
    {
        output.textContent = "invalid player name: '"+n+"' (must contain alphabets, no special chars or pure numbers)"
        return
    }
}



    //shuffle if random selected

    if(genType.value=="random"){

        names.sort(()=>Math.random()-0.5)
        
    }

    //make empty teams

    let teams = []
    for(let i=0;i<numTeams;i++){
        teams[i]=[]
    }

    //distribute players
    let index=0

    for(let n of names){
        teams[index].push(n)
        index=(index+1)%numTeams
    }

    //show results

let info = document.createElement('p')
    info.textContent = "Total Teams: "+numTeams+" | Players: "+names.join(', ')
    output.appendChild(info)

    for(let i=0;i<teams.length;i++){
        let div=document.createElement('div')
        div.className="teamCard"
        div.innerHTML="<h4>Team "+(i+1)+"</h4><p>"+teams[i].join(', ')+"</p>"
        output.appendChild(div)
    }
}

)

//I Added an extra feature : reset button

resetBtn.addEventListener('click', function()
{
    teamCount.value=""
    playerNames.value=""
    output.innerHTML=""
}  )
