import React from 'react';

function ProductSkeleton() {
  const shimmerStyle = {
    background: 'linear-gradient(90deg, #eee 25%, #ddd 50%, #eee 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite linear',
    borderRadius: '5px'
  };

  return (
    <>
      <style>
        {`
          @keyframes shimmer {
            from { background-position: 200% 0; }
            to { background-position: -200% 0; }
          }
        `}
      </style>

      <div className="container mt-4">
        <div className="row g-3">
          {Array.from({ length: 8 }).map((_, index) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={index}>
              <div className="card h-100">
                {/* Image */}
                <div
                  className="m-3"
                  style={{ ...shimmerStyle, height: '200px' }}
                />

                {/* Title */}
                <div className="card-body">
                  <div
                    className="mb-2"
                    style={{ ...shimmerStyle, height: '18px' }}
                  />
                  <div
                    className="mx-auto"
                    style={{ ...shimmerStyle, height: '18px', width: '60%' }}
                  />
                </div>

                {/* Price and Button */}
                <div className="card-footer bg-white">
                  <div
                    className="mx-auto mb-3"
                    style={{ ...shimmerStyle, height: '25px', width: '60%' }}
                  />
                  <div
                    style={{ ...shimmerStyle, height: '40px' }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default ProductSkeleton;
