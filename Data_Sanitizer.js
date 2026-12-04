/**
 * Log Sanitizer & Cleaner Lab
 *
 * This script sanitizes individual log entries by replacing disallowed characters
 * with "#", then processes batches of log lines while counting informational and
 * sanitized entries. Processing halts immediately with a failure message if a
 * fatal character ("$") is encountered, and skips entries starting with "/" as
 * informational entries.
 */



function sanitizeLog(entry, disallowedCharacters){
  let modified = []
  for (let char of entry){
    modified.push(char)
  }
  for (let i = 0; i < modified.length; i++) {
    if (disallowedCharacters.includes(modified[i])) {
      modified[i] = "#";
    }
  }
  let final = ""
  for(let i=0; i < modified.length; i++){
    final += modified[i]
  }
  return final
}
console.log(sanitizeLog("Server started on port 3000",["e", "E", "o", "r"]))

function cleanLogs(logs,disallowedCharacters){
  let informationalEntries = 0
  let sanitizedEnties = 0
  for (let i = 0; i < logs.length; i++) {
    if(logs[i].includes("$")){
      return "Sanitizing stopped. Failure Reason: Fatal character occurred."
    }else if(logs[i].startsWith("/")){
      informationalEntries += 1
      continue;
    }else {
      sanitizeLog(logs[i], disallowedCharacters)
      sanitizedEnties += 1
    }
  }
  let total = informationalEntries + sanitizedEnties
  return `Total Entry Count: ${total}. Sanitized Entry Count: ${sanitizedEnties}. Informational Entry Count: ${informationalEntries}. Finished sanitizing logs.`

}
let logs_1 = [
  "INFO: Server started on port 3000",
  "DEBUG: user=admin token=abc123 connected",
  "WARN: High memory usage detected at 87%"
];

let logs_2 = [
  "FATAL: System overload detected, shutting down",
  "DEBUG: token=def456$ refreshed for session",
  "ERROR: Null pointer exception in module auth"
];
let logs_3 = [
  "ERROR: Failed to connect to db, retry=3",
  "DEBUG: api_key=XYZ789 used in request",
  "/INFO: Cache cleared successfully",
  "WARN: Disk usage at 92%, threshold=90%",
  "/INFO: Disk usage stabilized"
];
console.log(cleanLogs(logs_1, ["a", "A", "c", "T"]))
console.log(cleanLogs(logs_3, ["a", "A", "c", "T"]))
