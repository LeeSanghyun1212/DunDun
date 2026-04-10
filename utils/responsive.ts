import { Dimensions, PixelRatio } from "react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// 기준 디자인 사이즈 (iPhone 14 기준: 390 x 844)
const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

/** 가로 기준 비율 크기 */
export const wp = (size: number) =>
  Math.round(PixelRatio.roundToNearestPixel((size / BASE_WIDTH) * SCREEN_WIDTH));

/** 세로 기준 비율 크기 */
export const hp = (size: number) =>
  Math.round(PixelRatio.roundToNearestPixel((size / BASE_HEIGHT) * SCREEN_HEIGHT));

/** 폰트 크기 (가로 기준) */
export const fs = (size: number) =>
  Math.round(PixelRatio.roundToNearestPixel((size / BASE_WIDTH) * SCREEN_WIDTH));

export const SCREEN = { WIDTH: SCREEN_WIDTH, HEIGHT: SCREEN_HEIGHT };
