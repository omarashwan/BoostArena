import type { Service, ServiceOption, OptionChoice } from '../types/database';

export interface PriceCalculation {
  basePrice: number;
  optionPrices: number;
  priorityMultiplier: number;
  subtotal: number;
  discount: number;
  total: number;
}

export function calculatePrice(
  service: Service,
  options: ServiceOption[],
  values: Record<string, string | boolean>,
  discountPercent = 0
): PriceCalculation {
  const basePrice = service.base_price;
  let optionPrices = 0;
  let priorityMultiplier = 1;

  for (const opt of options) {
    const val = values[opt.key];
    if (opt.type === 'select' && opt.choices?.choices && typeof val === 'string') {
      const choice = opt.choices.choices.find((c: OptionChoice) => c.value === val);
      if (choice) {
        if (opt.key === 'priority') {
          if (val === 'priority') priorityMultiplier = 1.15;
          else if (val === 'express') priorityMultiplier = 1.30;
        } else {
          optionPrices += choice.price;
        }
      }
    }
    if (opt.type === 'checkbox' && val === true && opt.choices?.choices) {
      const choice = opt.choices.choices[0];
      if (choice) optionPrices += choice.price;
    }
  }

  const subtotal = (basePrice + optionPrices) * priorityMultiplier;
  const discount = subtotal * (discountPercent / 100);
  const total = Math.max(0, subtotal - discount);

  return {
    basePrice,
    optionPrices,
    priorityMultiplier,
    subtotal,
    discount,
    total,
  };
}

export function getEstimatedTime(values: Record<string, string | boolean>): string {
  const priority = values['priority'];
  if (priority === 'express') return '12-24 hours';
  if (priority === 'priority') return '24-48 hours';
  return '48-72 hours';
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}
