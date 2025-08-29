// color design tokens export
export const tokensDark = {
  grey: {
    0: "#ffffff",
    10: "#fafafa",
    50: "#f5f5f5",
    100: "#eeeeee",
    200: "#e0e0e0",
    300: "#bdbdbd",
    400: "#9e9e9e",
    500: "#757575",
    600: "#616161",
    700: "#424242",
    800: "#212121",
    900: "#121212",
    1000: "#000000",
  },
  primary: {
    // Soft pink (#ec71a5) with lighter shades
    100: "#fff0f5",
    200: "#ffe1eb",
    300: "#ffd2e1",
    400: "#ffc3d7",
    500: "#ffb4cd",
    600: "#ffa5c3",
    700: "#ff96b9",
    800: "#ff87af",
    900: "#ff78a5",
  },
  secondary: {
    // Soft purple (#8c54a8) with lighter shades
    50: "#faf5ff",
    100: "#f5ebff",
    200: "#f0e1ff",
    300: "#ebd7ff",
    400: "#e6cdff",
    500: "#e1c3ff",
    600: "#dcb9ff",
    700: "#d7afff",
    800: "#d2a5ff",
    900: "#cd9bff",
  },
  text: {
    // Dark text colors for better readability
    primary: "#2c3e50",
    secondary: "#34495e",
    disabled: "#7f8c8d",
    hint: "#95a5a6",
    dark: "#2c3e50",
    light: "#ecf0f1",
  },
  accent: {
    // Lighter versions of the accent colors
    purple: "#e8d5f7",
    pink: "#ffd6e0",
    lavender: "#f0e6f5",
    navy: "#e6e8f5",
    maroon: "#f5e6eb",
    deepPurple: "#e8e0f5",
  }
};

// function that reverses the color palette
function reverseTokens(tokensDark) {
  const reversedTokens = {};
  Object.entries(tokensDark).forEach(([key, val]) => {
    const keys = Object.keys(val);
    const values = Object.values(val);
    const length = keys.length;
    const reversedObj = {};
    for (let i = 0; i < length; i++) {
      reversedObj[keys[i]] = values[length - i - 1];
    }
    reversedTokens[key] = reversedObj;
  });
  return reversedTokens;
}
export const tokensLight = reverseTokens(tokensDark);

// mui theme settings
export const themeSettings = (mode) => {
  return {
    palette: {
      mode: mode,
      ...(mode === "dark"
        ? {
            // palette values for dark mode
            primary: {
              ...tokensDark.primary,
              main: tokensDark.primary[600],
              light: tokensDark.primary[500],
            },
            secondary: {
              ...tokensDark.secondary,
              main: tokensDark.secondary[600],
            },
            neutral: {
              ...tokensDark.grey,
              main: tokensDark.grey[500],
            },
            background: {
              default: tokensDark.accent.navy,
              alt: tokensDark.accent.deepPurple,
            },
            text: {
              primary: "#000000",
              secondary: "#000000",
              disabled: "#000000",
              hint: "#000000",
            },
          }
        : {
            // palette values for light mode
            primary: {
              ...tokensLight.primary,
              main: tokensDark.primary[100],
              light: tokensDark.primary[200],
            },
            secondary: {
              ...tokensLight.secondary,
              main: tokensDark.secondary[100],
              light: tokensDark.secondary[200],
            },
            neutral: {
              ...tokensLight.grey,
              main: tokensDark.grey[500],
            },
            background: {
              default: tokensDark.grey[0],
              alt: tokensDark.grey[50],
            },
            text: {
              primary: "#000000",
              secondary: "#000000",
              disabled: "#000000",
              hint: "#000000",
            },
          }),
    },
    typography: {
      fontFamily: ["Inter", "sans-serif"].join(","),
      fontSize: 12,
      h1: {
        fontFamily: ["Inter", "sans-serif"].join(","),
        fontSize: 40,
        fontWeight: 700,
        transition: "all 0.3s ease",
        color: "#000000",
      },
      h2: {
        fontFamily: ["Inter", "sans-serif"].join(","),
        fontSize: 32,
        fontWeight: 700,
        transition: "all 0.3s ease",
        color: "#000000",
      },
      h3: {
        fontFamily: ["Inter", "sans-serif"].join(","),
        fontSize: 24,
        fontWeight: 700,
        transition: "all 0.3s ease",
        color: "#000000",
      },
      h4: {
        fontFamily: ["Inter", "sans-serif"].join(","),
        fontSize: 20,
        fontWeight: 600,
        transition: "all 0.3s ease",
        color: "#000000",
      },
      h5: {
        fontFamily: ["Inter", "sans-serif"].join(","),
        fontSize: 16,
        fontWeight: 600,
        transition: "all 0.3s ease",
        color: "#000000",
      },
      h6: {
        fontFamily: ["Inter", "sans-serif"].join(","),
        fontSize: 14,
        fontWeight: 600,
        transition: "all 0.3s ease",
        color: "#000000",
      },
      body1: {
        fontSize: 14,
        fontWeight: 400,
        color: "#000000",
      },
      body2: {
        fontSize: 12,
        fontWeight: 400,
        color: "#000000",
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: "12px",
            textTransform: "none",
            fontWeight: 600,
            transition: "all 0.3s ease",
            background: mode === "dark" ? tokensDark.primary[500] : tokensDark.primary[100],
            color: mode === "dark" ? tokensDark.text.light : tokensDark.text.primary,
            "&:hover": {
              transform: "translateY(-2px)",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              background: mode === "dark" ? tokensDark.primary[400] : tokensDark.primary[200],
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: "16px",
            transition: "all 0.3s ease",
            background: mode === "dark" ? tokensDark.accent.deepPurple : tokensDark.grey[50],
            color: mode === "dark" ? tokensDark.text.light : tokensDark.text.primary,
            "&:hover": {
              transform: "translateY(-4px)",
              boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: "16px",
            transition: "all 0.3s ease",
            background: mode === "dark" ? tokensDark.accent.deepPurple : tokensDark.grey[50],
            color: mode === "dark" ? tokensDark.text.light : tokensDark.text.primary,
          },
        },
      },
      MuiDataGrid: {
        styleOverrides: {
          root: {
            borderRadius: "16px",
            transition: "all 0.3s ease",
            background: mode === "dark" ? tokensDark.accent.deepPurple : tokensDark.grey[50],
            color: mode === "dark" ? tokensDark.text.light : tokensDark.text.primary,
          },
          cell: {
            transition: "all 0.3s ease",
            borderColor: mode === "dark" ? tokensDark.primary[800] : tokensDark.primary[100],
            color: mode === "dark" ? tokensDark.text.light : tokensDark.text.primary,
          },
          columnHeaders: {
            color: mode === "dark" ? tokensDark.text.light : tokensDark.text.primary,
            fontWeight: 600,
          },
        },
      },
    },
  };
};
