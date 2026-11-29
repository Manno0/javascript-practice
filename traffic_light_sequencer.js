**
 * Signal Phase Sequence & Timeline Lab
 *
 * Validates signal configurations, steps through light phases over a specified
 * number of cycles while skipping invalid durations, and builds an array of
 * cumulative timestamps representing the timeline of phase transitions.
 */

const config1 = {
  fault: false,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 4 }
  ]
};

const config2 = {
  fault: false,
  phases: [
    { color: "red", duration: 3 },
    { color: "yellow", duration: -2 },
    { color: "green", duration: 6 }
  ]
};

const config3 = {
  fault: true,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 6 }
  ]
};

const config4 = {
  fault: false,
  phases: []
};
function runSequence(config, cycles){
  if (config.phases.length == 0){
    console.log("No phases found")
  }
  if(config.fault == true){
    console.log("Faulted phase!")
    return true
  }
 
  for (let i=0; i < cycles; i++){
    for (let phase of config.phases){
      if (phase.duration <= 0){
        console.log("Invalid phase detected")
        continue;
      }
      console.log(`Switching to ${phase.color} for ${phase.duration} s`)
      
    }
    
  }
}

function generateTimeline(config, cycles){
  let time = []
  let timestamp = 0
  for (let i=0; i < cycles; i++){
    for (let phase of config.phases){
      timestamp+= phase.duration
      time.push(timestamp)
    }
  }
  return time

}
