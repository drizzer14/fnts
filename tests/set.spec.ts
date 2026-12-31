import sut from '../src/lens/set'

describe('set', () => {
  it('sets a top-level property without changing the source', () => {
    const source = { a: 1, b: 2 }

    expect(sut(source, 'a', 5)).toEqual({ a: 5, b: 2 })
    expect(source).toEqual({ a: 1, b: 2 })
  })

  it('sets an element of a top-level array', () => {
    const source = [10, 20]

    expect(sut(source)('0', 99)).toEqual([99, 20])
    expect(source).toEqual([10, 20])
  })

  describe('when setting a property', () => {
    it('should return source copy with modified value', () => {
      const source = { a: { b: { c: 1 } } }
      const result = sut(source)('a.b.c', 2)
      
      expect(result).toEqual({ a: { b: { c: 2 } } })
      expect(source === result).toBe(false)
    })
  })

  describe('when setting a nested array\'s element', () => {
    it('should return source copy with modified value', () => {
      const source = { a: { b: { c: [1] } } }
      const path = 'a.b.c.0'
      // @ts-ignore
      // @todo: fix later with Set
      const result = sut<typeof source, typeof path, 2>(path, 2)(source)

      expect(result).toEqual({ a: { b: { c: [2] } } })
      expect(source === result).toBe(false)
    })

    describe('when an element is object', () => {
      it('should return source copy with modified value', () => {
        const source = { a: { b: { c: [{ a: { b: 2 } }] } } }
        const result = sut(source, 'a.b.c.0.a.b', 3)

        expect(result).toEqual({ a: { b: { c: [{ a: { b: 3 } }] } } })
        expect(source === result).toBe(false)
      })
    })
  })
})
