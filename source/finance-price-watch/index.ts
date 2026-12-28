"use client";
import { useEffect, useState } from "react";
import { PRICE_WAIT_MILLISECONDS } from "@sharadox/micael-pires-web-library/finance-price";
import type { FinancePriceSource, FinancePriceState } from "@sharadox/micael-pires-web-library/finance-price/type";

/**
 * The crypto prices of `ids`, read from `source` as soon as there are ids and again every minute while the page is
 * open (the source itself never asks more than once a minute). Before any answer it is the source's current state.
 *
 * @example
 * const { status, prices, at } = useFinancePrices(browserFinancePrices, ["bitcoin", "ethereum"]);
 */
export function useFinancePrices(source: FinancePriceSource, ids: readonly string[] | undefined): FinancePriceState {
  const [state, setState] = useState(source.current);
  const key = ids?.join(",");
  useEffect(() => {
    if (key === undefined) return;
    let open = true;
    const list = key.split(",").filter(Boolean);
    const read = () =>
      void source.read(list).then((next) => {
        if (open) setState(next);
      });
    read();
    const timer = setInterval(read, PRICE_WAIT_MILLISECONDS);
    return () => {
      open = false;
      clearInterval(timer);
    };
  }, [source, key]);
  return state;
}
