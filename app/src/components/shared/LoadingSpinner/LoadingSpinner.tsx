import { ProgressCircle } from '@heroui/react'

const LoadingSpinner = () => {
  return (
    <div className="max-w-150 mx-auto py-16">
      <ProgressCircle aria-label="Loading" isIndeterminate>
        <ProgressCircle.Track>
          <ProgressCircle.TrackCircle />
          <ProgressCircle.FillCircle />
        </ProgressCircle.Track>
      </ProgressCircle>
    </div>
  )
}

export default LoadingSpinner
