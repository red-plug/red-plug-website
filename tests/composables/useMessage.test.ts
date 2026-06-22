import { useMessage } from '../../src/composables/useMessage'

describe('useMessage', () => {
  it('initializes with an empty message', () => {
    const { message } = useMessage()
    expect(message.value).toBe('')
  })

  it('updates message via setMessage', () => {
    const { message, setMessage } = useMessage()
    setMessage('Hola Red Plug')
    expect(message.value).toBe('Hola Red Plug')
  })

  it('shares state across instances', () => {
    const instance1 = useMessage()
    const instance2 = useMessage()
    instance1.setMessage('shared')
    expect(instance2.message.value).toBe('shared')
    instance1.setMessage('')
  })
})
