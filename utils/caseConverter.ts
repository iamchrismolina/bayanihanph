function snakeToCamel<T>(
  obj: Record<string, T> | any
): Record<string, T> | any {
  if (typeof obj !== "object" || obj === null) {
    return obj
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => snakeToCamel(item))
  }

  const newObj: Record<string, T> = {}
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const camelKey = key.replace(/(_\w)/g, (k) => k[1].toUpperCase())
      newObj[camelKey] = snakeToCamel(obj[key])
    }
  }
  return newObj
}

function camelToSnake<T>(fields: Record<string, T>) {
  // because this function can receive map of ArrayNodes, we have to do this
  let jsonFields = JSON.parse(JSON.stringify(fields))

  for (let key in jsonFields) {
    if (jsonFields[key] instanceof Object) {
      // we need to go deeper!
      jsonFields[key] = camelToSnake(jsonFields[key])
    }

    let snakeKey = key
      .replace(/\.?([A-Z]+)/g, function (x, y) {
        return "_" + y.toLowerCase()
      })
      .replace(/^_/, "")
    jsonFields[snakeKey] = jsonFields[key]
    // remove the unwanted camelCase key
    if (snakeKey !== key) {
      delete jsonFields[key]
    }
  }
  return jsonFields
}

export { camelToSnake, snakeToCamel }
