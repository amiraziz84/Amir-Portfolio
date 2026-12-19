function errorHandler(error, req, res, next) {
  if (error.code === 11000) {
    return res.status(409).json({ success: false, message: 'A record with this value already exists' })
  }

  if (error.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: Object.values(error.errors).map((item) => item.message),
    })
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid record ID' })
  }

  if (error.type === 'entity.too.large') {
    return res.status(413).json({ success: false, message: 'Request body is too large' })
  }

  console.error(error)
  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || 'Internal server error',
  })
}

module.exports = errorHandler
