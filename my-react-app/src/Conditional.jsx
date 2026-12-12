
function Goal(props){
const goal = props.isGoal
if(goal){
    return <MadeGoal/>
}
    return <MissedGoal/>
}

function MadeGoal(){
    return <h1> Made Goal</h1>
}

function MissedGoal(){
    return <h1> Missed Goal</h1>
}

export default Goal;