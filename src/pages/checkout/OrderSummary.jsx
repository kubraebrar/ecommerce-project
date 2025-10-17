import {Update } from './Update';

export function OrderSummary({cart, deliveryOptions, loadCart}) {
    return (
        <div className="order-summary">
            {deliveryOptions.length > 0 && cart.map((cartItem) => {
                return (
                    <Update key={cartItem.productId} cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart} />
                    
                );

            })}
        </div>
    );

}