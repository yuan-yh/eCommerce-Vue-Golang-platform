// 封装一个函数：获取一个结果：当前是早上| 上午｜下午｜晚上
export const getTime = () => {
  let message = ''
  // 通过内置构造函数Date
  const hours = new Date().getHours()
  if (hours <= 11) {
    message = 'Morning'
  } else if (hours <= 17) {
    message = 'Afternoon'
  } else if (hours <= 23) {
    message = 'Evening'
  } else if (hours < 4) {
    message = 'Night'
  }
  return message
}
