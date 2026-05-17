import React from 'react'

const DateTime = () => {
  const now = new Date()

  const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ]

  const weekday = weekdayNames[now.getDay()]
  const month = monthNames[now.getMonth()]
  const day = now.getDate()

  let hours = now.getHours()
  const minutes = now.getMinutes().toString().padStart(2, '0')
  const period = hours >= 12 ? 'PM' : 'AM'

  if (hours === 0) {
    hours = 12
  } else if (hours > 12) {
    hours -= 12
  }

  const formattedDateTime = `${weekday} ${month} ${day} ${hours}:${minutes} ${period}`

  return <span>{formattedDateTime}</span>
}

export default DateTime
