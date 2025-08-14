import * as RealtimeIRL from "@rtirl/api"

const key = "key-here"

RealtimeIRL.forPullKey(key).addLocationListener((location) => {
  console.log(location)
}) 