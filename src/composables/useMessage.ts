import { ref } from 'vue'

const message = ref('')

export const useMessage = () => {
  const setMessage = (newMessage: string) => {
    message.value = newMessage
  }

  return {
    message,
    setMessage,
  }
}
