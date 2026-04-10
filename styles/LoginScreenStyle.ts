import { StyleSheet } from "react-native";
import { wp, hp, fs } from "../utils/responsive";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: wp(30),
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: hp(80),
  },
  logoText: {
    fontSize: fs(48),
    fontWeight: "900",
    color: "#4A90E2",
    letterSpacing: -1,
  },
  subText: {
    fontSize: fs(16),
    color: "#888",
    marginTop: hp(12),
  },
  buttonList: {
    width: "100%",
    gap: hp(14),
  },
  button: {
    width: "100%",
    height: hp(56),
    borderRadius: wp(12),
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  buttonText: {
    fontSize: fs(16),
    fontWeight: "bold",
  },
  footerText: {
    marginTop: hp(40),
    fontSize: fs(12),
    color: "#bbb",
  },
});
