import React from 'react';

import type { SemanticColorKey } from './semanticTokens';

import { Theme } from './index';

/** How a semantic token is previewed: what is painted, and on what. */
type TokenSample = {
  key: SemanticColorKey;
  /** `text`: the token colors "Aa" on `on`. `fill`: the token is painted over `on`. */
  kind: 'text' | 'fill' | 'border';
  /** Backdrop: another color key. Defaults to `background`. */
  on?: keyof Theme['colors'];
};

const SEMANTIC_GROUPS: { title: string; samples: TokenSample[] }[] = [
  {
    title: 'Text on status fills',
    samples: [
      { key: 'textOnSuccess', kind: 'text', on: 'success' },
      { key: 'textOnWarning', kind: 'text', on: 'warning' },
      { key: 'textOnError', kind: 'text', on: 'error' },
      { key: 'textOnInfo', kind: 'text', on: 'info' },
    ],
  },
  {
    title: 'Status and brand colors as text',
    samples: [
      { key: 'successText', kind: 'text' },
      { key: 'warningText', kind: 'text' },
      { key: 'errorText', kind: 'text' },
      { key: 'infoText', kind: 'text' },
      { key: 'primaryText', kind: 'text' },
    ],
  },
  {
    title: 'Status surfaces and borders',
    samples: [
      { key: 'successBg', kind: 'fill' },
      { key: 'warningBg', kind: 'fill' },
      { key: 'errorBg', kind: 'fill' },
      { key: 'infoBg', kind: 'fill' },
      { key: 'successBorder', kind: 'border' },
      { key: 'warningBorder', kind: 'border' },
      { key: 'errorBorder', kind: 'border' },
      { key: 'infoBorder', kind: 'border' },
    ],
  },
  {
    title: 'Interaction states',
    samples: [
      { key: 'backgroundSelected', kind: 'fill', on: 'surface' },
      { key: 'backgroundActive', kind: 'fill', on: 'surface' },
      { key: 'focusRing', kind: 'border' },
    ],
  },
  {
    title: 'Borders, disabled and overlay',
    samples: [
      { key: 'borderSubtle', kind: 'border' },
      { key: 'borderStrong', kind: 'border' },
      { key: 'textDisabled', kind: 'text', on: 'backgroundDisabled' },
      { key: 'backgroundDisabled', kind: 'fill' },
      { key: 'overlay', kind: 'fill' },
    ],
  },
];

export interface ThemeShowcaseProps {
  theme: Theme;
  /**
   * Optional title for the showcase
   */
  title?: string;
  /**
   * Show raw theme values alongside visual representations
   */
  showValues?: boolean;
  /**
   * Sections to display - by default shows all
   */
  sections?: ('colors' | 'typography' | 'spacing' | 'shadows' | 'radii')[];
}

/**
 * A comprehensive theme showcase component that visually displays all theme properties.
 * Useful for theme editors, documentation, and theme development.
 */
export const ThemeShowcase: React.FC<ThemeShowcaseProps> = ({
  theme,
  title,
  showValues = true,
  sections = ['colors', 'typography', 'spacing', 'shadows', 'radii'],
}) => {
  const semanticColors = theme.colors;

  const containerStyle: React.CSSProperties = {
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
    backgroundColor: theme.colors.background,
    padding: theme.space[4],
    minHeight: '100vh',
  };

  const sectionStyle: React.CSSProperties = {
    marginBottom: theme.space[5],
    padding: theme.space[4],
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii[2],
    border: `1px solid ${theme.colors.border}`,
  };

  const headingStyle: React.CSSProperties = {
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes[5],
    fontWeight: theme.fontWeights.heading,
    marginBottom: theme.space[3],
    color: theme.colors.primary,
  };

  const subheadingStyle: React.CSSProperties = {
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes[3],
    fontWeight: theme.fontWeights.medium,
    marginBottom: theme.space[2],
    marginTop: theme.space[3],
    color: theme.colors.text,
  };

  return (
    <div style={containerStyle}>
      {title && (
        <h1
          style={{
            ...headingStyle,
            fontSize: theme.fontSizes[6],
            marginBottom: theme.space[4],
          }}
        >
          {title}
        </h1>
      )}

      {sections.includes('colors') && (
        <div style={sectionStyle}>
          <h2 style={headingStyle}>Colors</h2>

          {/* Primary Colors */}
          <h3 style={subheadingStyle}>Primary Colors</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: theme.space[3],
              marginBottom: theme.space[3],
            }}
          >
            {['text', 'background', 'primary', 'secondary', 'accent', 'muted'].map((key) => {
              const color = theme.colors[key as keyof typeof theme.colors];
              if (!color) return null;
              return (
                <div
                  key={key}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: theme.space[2],
                    backgroundColor: theme.colors.backgroundLight,
                    borderRadius: theme.radii[1],
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      backgroundColor: color,
                      border: `1px solid ${theme.colors.border}`,
                      borderRadius: theme.radii[1],
                      marginRight: theme.space[2],
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontFamily: theme.fonts.monospace,
                        fontSize: theme.fontSizes[1],
                        fontWeight: theme.fontWeights.medium,
                      }}
                    >
                      {key}
                    </div>
                    {showValues && (
                      <div
                        style={{
                          fontFamily: theme.fonts.monospace,
                          fontSize: theme.fontSizes[0],
                          color: theme.colors.textSecondary,
                        }}
                      >
                        {color}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Status Colors */}
          <h3 style={subheadingStyle}>Status Colors</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: theme.space[3],
              marginBottom: theme.space[3],
            }}
          >
            {['success', 'warning', 'error', 'info'].map((key) => {
              const color = theme.colors[key as keyof typeof theme.colors];
              if (!color) return null;
              return (
                <div
                  key={key}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: theme.space[2],
                    backgroundColor: theme.colors.backgroundLight,
                    borderRadius: theme.radii[1],
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      backgroundColor: color,
                      border: `1px solid ${theme.colors.border}`,
                      borderRadius: theme.radii[1],
                      marginRight: theme.space[2],
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontFamily: theme.fonts.monospace,
                        fontSize: theme.fontSizes[1],
                        fontWeight: theme.fontWeights.medium,
                      }}
                    >
                      {key}
                    </div>
                    {showValues && (
                      <div
                        style={{
                          fontFamily: theme.fonts.monospace,
                          fontSize: theme.fontSizes[0],
                          color: theme.colors.textSecondary,
                        }}
                      >
                        {color}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Text on Primary, Secondary & Accent */}
          <h3 style={subheadingStyle}>Text on Primary, Secondary & Accent</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: theme.space[3],
              marginBottom: theme.space[3],
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: theme.space[2],
                backgroundColor: theme.colors.backgroundLight,
                borderRadius: theme.radii[1],
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: theme.colors.textOnPrimary,
                  border: `1px solid ${theme.colors.border}`,
                  borderRadius: theme.radii[1],
                  marginRight: theme.space[2],
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: theme.fonts.monospace,
                    fontSize: theme.fontSizes[1],
                    fontWeight: theme.fontWeights.medium,
                  }}
                >
                  textOnPrimary
                </div>
                {showValues && (
                  <div
                    style={{
                      fontFamily: theme.fonts.monospace,
                      fontSize: theme.fontSizes[0],
                      color: theme.colors.textSecondary,
                    }}
                  >
                    {theme.colors.textOnPrimary}
                  </div>
                )}
              </div>
            </div>
            <div
              style={{
                padding: theme.space[3],
                backgroundColor: theme.colors.primary,
                borderRadius: theme.radii[1],
                border: `1px solid ${theme.colors.border}`,
              }}
            >
              <div
                style={{
                  fontFamily: theme.fonts.monospace,
                  fontSize: theme.fontSizes[2],
                  fontWeight: theme.fontWeights.medium,
                  color: theme.colors.textOnPrimary,
                }}
              >
                Sample text on primary
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: theme.space[2],
                backgroundColor: theme.colors.backgroundLight,
                borderRadius: theme.radii[1],
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: theme.colors.textOnSecondary,
                  border: `1px solid ${theme.colors.border}`,
                  borderRadius: theme.radii[1],
                  marginRight: theme.space[2],
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: theme.fonts.monospace,
                    fontSize: theme.fontSizes[1],
                    fontWeight: theme.fontWeights.medium,
                  }}
                >
                  textOnSecondary
                </div>
                {showValues && (
                  <div
                    style={{
                      fontFamily: theme.fonts.monospace,
                      fontSize: theme.fontSizes[0],
                      color: theme.colors.textSecondary,
                    }}
                  >
                    {theme.colors.textOnSecondary}
                  </div>
                )}
              </div>
            </div>
            <div
              style={{
                padding: theme.space[3],
                backgroundColor: theme.colors.secondary,
                borderRadius: theme.radii[1],
                border: `1px solid ${theme.colors.border}`,
              }}
            >
              <div
                style={{
                  fontFamily: theme.fonts.monospace,
                  fontSize: theme.fontSizes[2],
                  fontWeight: theme.fontWeights.medium,
                  color: theme.colors.textOnSecondary,
                }}
              >
                Sample text on secondary
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: theme.space[2],
                backgroundColor: theme.colors.backgroundLight,
                borderRadius: theme.radii[1],
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: theme.colors.textOnAccent,
                  border: `1px solid ${theme.colors.border}`,
                  borderRadius: theme.radii[1],
                  marginRight: theme.space[2],
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: theme.fonts.monospace,
                    fontSize: theme.fontSizes[1],
                    fontWeight: theme.fontWeights.medium,
                  }}
                >
                  textOnAccent
                </div>
                {showValues && (
                  <div
                    style={{
                      fontFamily: theme.fonts.monospace,
                      fontSize: theme.fontSizes[0],
                      color: theme.colors.textSecondary,
                    }}
                  >
                    {theme.colors.textOnAccent}
                  </div>
                )}
              </div>
            </div>
            <div
              style={{
                padding: theme.space[3],
                backgroundColor: theme.colors.accent,
                borderRadius: theme.radii[1],
                border: `1px solid ${theme.colors.border}`,
              }}
            >
              <div
                style={{
                  fontFamily: theme.fonts.monospace,
                  fontSize: theme.fontSizes[2],
                  fontWeight: theme.fontWeights.medium,
                  color: theme.colors.textOnAccent,
                }}
              >
                Sample text on accent
              </div>
            </div>
          </div>

          {/* Background Colors */}
          <h3 style={subheadingStyle}>Background Colors</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: theme.space[3],
            }}
          >
            {[
              'backgroundSecondary',
              'backgroundTertiary',
              'backgroundLight',
              'backgroundDark',
              'backgroundHover',
              'surface',
            ].map((key) => {
              const color = theme.colors[key as keyof typeof theme.colors];
              if (!color) return null;
              return (
                <div
                  key={key}
                  style={{
                    padding: theme.space[3],
                    backgroundColor: color,
                    border: `1px solid ${theme.colors.border}`,
                    borderRadius: theme.radii[1],
                  }}
                >
                  <div
                    style={{
                      fontFamily: theme.fonts.monospace,
                      fontSize: theme.fontSizes[1],
                      fontWeight: theme.fontWeights.medium,
                    }}
                  >
                    {key}
                  </div>
                  {showValues && (
                    <div
                      style={{
                        fontFamily: theme.fonts.monospace,
                        fontSize: theme.fontSizes[0],
                        color: theme.colors.textSecondary,
                        marginTop: theme.space[1],
                      }}
                    >
                      {color}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Semantic tokens */}
          {SEMANTIC_GROUPS.map((group) => (
            <React.Fragment key={group.title}>
              <h3 style={subheadingStyle}>{group.title}</h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                  gap: theme.space[3],
                  marginBottom: theme.space[3],
                }}
              >
                {group.samples.map(({ key, kind, on = 'background' }) => {
                  const color = semanticColors[key];
                  const backdrop = semanticColors[on] as string;
                  return (
                    <div
                      key={key}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        padding: theme.space[2],
                        backgroundColor: theme.colors.backgroundLight,
                        borderRadius: theme.radii[1],
                      }}
                    >
                      <div
                        style={{
                          position: 'relative',
                          flexShrink: 0,
                          width: 40,
                          height: 40,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          overflow: 'hidden',
                          boxSizing: 'border-box',
                          backgroundColor: backdrop,
                          border:
                            kind === 'border'
                              ? `2px solid ${color}`
                              : `1px solid ${theme.colors.border}`,
                          borderRadius: theme.radii[1],
                          marginRight: theme.space[2],
                          color: kind === 'text' ? color : undefined,
                          fontWeight: theme.fontWeights.semibold,
                          fontSize: theme.fontSizes[1],
                        }}
                      >
                        {kind === 'fill' && (
                          <div style={{ position: 'absolute', inset: 0, backgroundColor: color }} />
                        )}
                        {kind === 'text' && 'Aa'}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontFamily: theme.fonts.monospace,
                            fontSize: theme.fontSizes[1],
                            fontWeight: theme.fontWeights.medium,
                          }}
                        >
                          {key}
                        </div>
                        {showValues && (
                          <div
                            style={{
                              fontFamily: theme.fonts.monospace,
                              fontSize: theme.fontSizes[0],
                              color: theme.colors.textSecondary,
                            }}
                          >
                            {color}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </React.Fragment>
          ))}
        </div>
      )}

      {sections.includes('typography') && (
        <div style={sectionStyle}>
          <h2 style={headingStyle}>Typography</h2>

          {/* Font Families */}
          <h3 style={subheadingStyle}>Font Families</h3>
          <div style={{ marginBottom: theme.space[4] }}>
            <div
              style={{
                fontFamily: theme.fonts.heading,
                fontSize: theme.fontSizes[4],
                marginBottom: theme.space[2],
              }}
            >
              Heading Font:{' '}
              {showValues && (
                <span
                  style={{
                    fontFamily: theme.fonts.monospace,
                    fontSize: theme.fontSizes[1],
                    color: theme.colors.textSecondary,
                  }}
                >
                  {' '}
                  {theme.fonts.heading}
                </span>
              )}
            </div>
            <div
              style={{
                fontFamily: theme.fonts.body,
                fontSize: theme.fontSizes[2],
                marginBottom: theme.space[2],
              }}
            >
              Body Font:{' '}
              {showValues && (
                <span
                  style={{
                    fontFamily: theme.fonts.monospace,
                    fontSize: theme.fontSizes[1],
                    color: theme.colors.textSecondary,
                  }}
                >
                  {' '}
                  {theme.fonts.body}
                </span>
              )}
            </div>
            <div
              style={{
                fontFamily: theme.fonts.monospace,
                fontSize: theme.fontSizes[2],
              }}
            >
              Monospace Font:{' '}
              {showValues && (
                <span
                  style={{
                    fontSize: theme.fontSizes[1],
                    color: theme.colors.textSecondary,
                  }}
                >
                  {' '}
                  {theme.fonts.monospace}
                </span>
              )}
            </div>
          </div>

          {/* Font Sizes */}
          <h3 style={subheadingStyle}>Font Sizes</h3>
          <div style={{ marginBottom: theme.space[4] }}>
            {theme.fontSizes.map((size, index) => (
              <div
                key={index}
                style={{
                  fontSize: size,
                  lineHeight: theme.lineHeights.body,
                  marginBottom: theme.space[1],
                }}
              >
                Size {index}: Sample Text {showValues && `(${size}px)`}
              </div>
            ))}
          </div>

          {/* Font Weights */}
          <h3 style={subheadingStyle}>Font Weights</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: theme.space[2],
            }}
          >
            {Object.entries(theme.fontWeights).map(([name, weight]) => (
              <div
                key={name}
                style={{
                  fontWeight: weight,
                  fontSize: theme.fontSizes[2],
                }}
              >
                {name} {showValues && `(${weight})`}
              </div>
            ))}
          </div>
        </div>
      )}

      {sections.includes('spacing') && (
        <div style={sectionStyle}>
          <h2 style={headingStyle}>Spacing</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space[2] }}>
            {theme.space.map((space, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'center' }}>
                <div
                  style={{
                    width: 60,
                    fontFamily: theme.fonts.monospace,
                    fontSize: theme.fontSizes[1],
                    color: theme.colors.textSecondary,
                  }}
                >
                  [{index}]
                </div>
                <div
                  style={{
                    height: 24,
                    width: space,
                    backgroundColor: theme.colors.primary,
                    borderRadius: theme.radii[1],
                  }}
                />
                {showValues && (
                  <div
                    style={{
                      marginLeft: theme.space[2],
                      fontFamily: theme.fonts.monospace,
                      fontSize: theme.fontSizes[1],
                      color: theme.colors.textSecondary,
                    }}
                  >
                    {space}px
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {sections.includes('radii') && (
        <div style={sectionStyle}>
          <h2 style={headingStyle}>Border Radii</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
              gap: theme.space[3],
            }}
          >
            {theme.radii.map((radius, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: 80,
                    height: 80,
                    backgroundColor: theme.colors.primary,
                    borderRadius: radius,
                    marginBottom: theme.space[1],
                    margin: '0 auto',
                  }}
                />
                <div
                  style={{
                    fontFamily: theme.fonts.monospace,
                    fontSize: theme.fontSizes[0],
                    color: theme.colors.textSecondary,
                  }}
                >
                  [{index}] {showValues && `${radius}px`}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {sections.includes('shadows') && (
        <div style={sectionStyle}>
          <h2 style={headingStyle}>Shadows</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
              gap: theme.space[4],
            }}
          >
            {theme.shadows.map((shadow, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: 100,
                    height: 100,
                    backgroundColor: theme.colors.background,
                    boxShadow: shadow,
                    borderRadius: theme.radii[2],
                    margin: '0 auto',
                    marginBottom: theme.space[2],
                    border: `1px solid ${theme.colors.border}`,
                  }}
                />
                <div
                  style={{
                    fontFamily: theme.fonts.monospace,
                    fontSize: theme.fontSizes[0],
                    color: theme.colors.textSecondary,
                  }}
                >
                  Shadow [{index}]
                </div>
                {showValues && (
                  <div
                    style={{
                      fontFamily: theme.fonts.monospace,
                      fontSize: theme.fontSizes[0],
                      color: theme.colors.textMuted,
                      marginTop: theme.space[1],
                    }}
                  >
                    {shadow === 'none' ? 'none' : '...'}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeShowcase;
