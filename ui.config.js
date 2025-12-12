export default {
  modules: ['@pinia/nuxt'],
  pinia: {
    autoImports: ['defineStore', 'storeToRefs'],
  },
  colorMode: false,
  ui: {
    primary: 'blue', // Zmień z domyślnego 'green'
    gray: 'slate',

    container: {
      base: 'max-w-screen-xl mx-auto px-4 sm:px-4 md:px-4 lg:px-4 py-12'
    },

    // ========================================
    // PRZYCISKI - DOKŁADNE KOLORY Z FIGMY
    // ========================================
    button: {
      defaultVariants: {
        size: 'lg',
        variant: 'solid',
        color: 'primary'
      },
      slots: {
        base: 'inline-flex items-center justify-center font-bold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed',
        leadingIcon: 'shrink-0',
        trailingIcon: 'shrink-0'
      },
      variants: {
        // ROZMIARY
        size: {
          // Large buttons (18px text)
          lg: 'px-6 py-3 text-[18px] leading-[150%] rounded-lg gap-2',
          // Small buttons (16px text)
          sm: 'px-4 py-2 text-[16px] leading-[150%] rounded-md gap-1.5',
          // Icon only
          icon: 'p-2'
        },

        // KOLORY
        color: {
          primary: '',
          secondary: '',
          triary: '',
          ghost: ''
        },

        // WARIANTY
        variant: {
          // Solid (wypełnione)
          solid: '',
          // Outline (tylko obramowanie)
          outline: 'bg-transparent border-2',
          // Ghost (bez tła i obramowania)
          ghost: 'bg-transparent'
        }
      },
      compoundVariants: [
        // ========================================
        // PRIMARY SOLID
        // ========================================
        {
          color: 'primary',
          variant: 'solid',
          class: 'bg-[#1C337F] text-white hover:bg-[#162865] active:bg-[#132358] focus-visible:outline-[#1C337F]'
        },
        {
          color: 'primary',
          variant: 'solid',
          class: {
            base: 'disabled:bg-[#D1D6E5] disabled:text-white disabled:opacity-100'
          }
        },

        // ========================================
        // PRIMARY OUTLINE
        // ========================================
        {
          color: 'primary',
          variant: 'outline',
          class: '!bg-transparent !border-[#1C337F] !text-[#1C337F] !shadow-none hover:!border-[#162865] hover:!text-[#162865] hover:!shadow-none active:!border-[#132358] active:!text-[#101E4C] active:!bg-[#E8EAF2] active:!shadow-none focus-visible:!outline-none focus-visible:!shadow-none focus-visible:!ring-0'
        },
        {
          color: 'primary',
          variant: 'outline',
          class: {
            base: 'disabled:!border-[#D1D6E5] disabled:!text-[#D1D6E5] disabled:opacity-100 disabled:!shadow-none'
          }
        },

        // ========================================
        // SECONDARY SOLID
        // ========================================
        {
          color: 'secondary',
          variant: 'solid',
          class: 'bg-[#D9214E] text-white hover:bg-[#AD1A3E] active:bg-[#971736] focus-visible:outline-[#D9214E]'
        },
        {
          color: 'secondary',
          variant: 'solid',
          class: {
            base: 'disabled:bg-[#F7D2DB] disabled:text-white disabled:opacity-100'
          }
        },

        // ========================================
        // SECONDARY OUTLINE
        // ========================================
        {
          color: 'secondary',
          variant: 'outline',
          class: '!border-[#D9214E] !text-[#D9214E] hover:!border-[#AD1A3E] hover:!text-[#AD1A3E] hover:shadow-[0_0_0_1px_#AD1A3E] active:!border-[#971736] active:!text-[#7D1329] active:!bg-[#FDEDF1] focus-visible:!outline-[#D9214E]'
        },
        {
          color: 'secondary',
          variant: 'outline',
          class: {
            base: 'disabled:!border-[#F7D2DB] disabled:!text-[#F7D2DB] disabled:opacity-100 disabled:shadow-none'
          }
        },

        // ========================================
        // TRIARY SOLID
        // ========================================
        {
          color: 'triary',
          variant: 'solid',
          class: 'bg-[#F9FAFB] text-[#1F2937] hover:bg-[#374151] hover:text-[#FEFDFD] active:bg-[#1F2937] active:text-[#FEFDFD] focus-visible:outline-[#374151]'
        },
        {
          color: 'triary',
          variant: 'solid',
          class: {
            base: 'disabled:bg-[#F9FAFB] disabled:text-[#D1D5DB] disabled:opacity-100'
          }
        },

        // ========================================
        // TRIARY OUTLINE
        // ========================================
        {
          color: 'triary',
          variant: 'outline',
          class: '!border-[#1F2937] !text-[#1F2937] hover:!border-[#374151] hover:!text-[#374151] hover:shadow-[0_0_0_1px_#374151] active:!border-[#1F2937] active:!text-[#111827] active:!bg-[#F3F4F6] focus-visible:!outline-[#374151]'
        },
        {
          color: 'triary',
          variant: 'outline',
          class: {
            base: 'disabled:!border-[#D1D5DB] disabled:!text-[#D1D5DB] disabled:opacity-100 disabled:shadow-none'
          }
        },

        // ========================================
        // GHOST
        // ========================================
        {
          color: 'ghost',
          variant: 'ghost',
          class: 'text-[#1F2937] hover:bg-[#F9FAFB] active:bg-[#F3F4F6]'
        },
        {
          color: 'ghost',
          variant: 'ghost',
          class: {
            base: 'disabled:text-[#D1D5DB] disabled:opacity-100'
          }
        }
      ]
    },

    // ========================================
    // POZOSTAŁE KOMPONENTY
    // ========================================
    slideover: {
      slots: {
        overlay: 'fixed inset-0 bg-primary/50 z-50',
        content: 'fixed bg-default divide-y divide-default sm:ring ring-default sm:shadow-lg flex flex-col focus:outline-none',
        header: 'flex items-center gap-1.5 p-4 sm:px-6 min-h-16',
        wrapper: '',
        body: 'flex-1 overflow-y-auto p-4 sm:p-6',
        footer: 'flex items-center gap-1.5 p-4 sm:px-6',
        title: 'text-highlighted font-semibold',
        description: 'mt-1 text-muted text-sm',
        close: 'absolute top-4 end-4'
      },
      variants: {
        side: {
          top: {
            content: 'inset-x-0 top-0 max-h-full'
          },
          right: {
            content: 'right-0 inset-y-0 w-full max-w-full md:max-w-lg z-50 overflow-y-auto'
          },
          bottom: {
            content: 'inset-x-0 bottom-0 max-h-full'
          },
          left: {
            content: 'left-0 inset-y-0 w-full max-w-md'
          }
        },
        transition: {
          true: {
            overlay: 'data-[state=open]:animate-[fade-in_200ms_ease-out] data-[state=closed]:animate-[fade-out_200ms_ease-in]'
          }
        }
      },
      compoundVariants: [
        {
          transition: true,
          side: 'top',
          class: {
            content: 'data-[state=open]:animate-[slide-in-from-top_200ms_ease-in-out] data-[state=closed]:animate-[slide-out-to-top_200ms_ease-in-out]'
          }
        },
        {
          transition: true,
          side: 'right',
          class: {
            content: 'data-[state=open]:animate-[slide-in-from-right_200ms_ease-in-out] data-[state=closed]:animate-[slide-out-to-right_200ms_ease-in-out]'
          }
        },
        {
          transition: true,
          side: 'bottom',
          class: {
            content: 'data-[state=open]:animate-[slide-in-from-bottom_200ms_ease-in-out] data-[state=closed]:animate-[slide-out-to-bottom_200ms_ease-in-out]'
          }
        },
        {
          transition: true,
          side: 'left',
          class: {
            content: 'data-[state=open]:animate-[slide-in-from-left_200ms_ease-in-out] data-[state=closed]:animate-[slide-out-to-left_200ms_ease-in-out]'
          }
        }
      ]
    },

    pageGrid: {
      base: 'grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6'
    },

    card: {
      slots: {
        root: 'rounded-xl overflow-hidden',
        header: 'p-6 pb-0 sm:pb-0 border-none',
        footer: 'border-t',
        body: 'p-0 sm:p-0 pt-0 sm:pt-0 border-none flex-1'
      },
      variants: {
        variant: {
          solid: {
            root: 'bg-inverted text-inverted'
          },
          outline: {
            root: 'bg-default ring ring-default divide-y divide-default'
          },
          soft: {
            root: 'bg-elevated/50 divide-y divide-default'
          },
          subtle: {
            root: 'bg-elevated/50 ring ring-default divide-y divide-default'
          }
        }
      },
      defaultVariants: {
        variant: 'outline'
      }
    },

    input: {
      slots: {
        root: 'rounded-md border-none'
      },
      variants: {
        variant: {
          subtle: "bg-input-background text-primary placeholder:text-primary-foreground"
        }
      },
      defaultVariants: {
        variant: 'subtle'
      }
    },

    tabs: {
      slots: {
        root: 'flex items-center gap-2',
        list: 'relative flex p-1 group',
        indicator: 'absolute transition-[translate,width] duration-200',
        trigger: [
          'group relative inline-flex items-center min-w-0 data-[state=inactive]:text-muted hover:data-[state=inactive]:not-disabled:text-default font-medium rounded-md disabled:cursor-not-allowed disabled:opacity-75',
          'transition-colors'
        ],
        leadingIcon: 'shrink-0',
        leadingAvatar: 'shrink-0',
        leadingAvatarSize: '',
        label: 'truncate',
        trailingBadge: 'shrink-0',
        trailingBadgeSize: 'sm',
        content: 'focus:outline-none w-full'
      },
      variants: {
        color: {
          primary: '',
          secondary: '',
          success: '',
          info: '',
          warning: '',
          error: '',
          neutral: ''
        },
        variant: {
          pill: {
            list: 'bg-input-background rounded-lg',
            trigger: 'grow',
            indicator: 'rounded-md shadow-xs'
          },
          link: {
            list: 'border-default',
            indicator: 'rounded-full',
            trigger: 'focus:outline-none'
          }
        },
        orientation: {
          horizontal: {
            root: 'flex-col',
            list: 'w-full',
            indicator: 'left-0 w-(--reka-tabs-indicator-size) translate-x-(--reka-tabs-indicator-position)',
            trigger: 'justify-center'
          },
          vertical: {
            list: 'flex-col',
            indicator: 'top-0 h-(--reka-tabs-indicator-size) translate-y-(--reka-tabs-indicator-position)'
          }
        },
        size: {
          xs: {
            trigger: 'px-2 py-1 text-xs gap-1',
            leadingIcon: 'size-4',
            leadingAvatarSize: '3xs'
          },
          sm: {
            trigger: 'px-2.5 py-1.5 text-xs gap-1.5',
            leadingIcon: 'size-4',
            leadingAvatarSize: '3xs'
          },
          md: {
            trigger: 'px-3 py-1.5 text-sm gap-1.5',
            leadingIcon: 'size-5',
            leadingAvatarSize: '2xs'
          },
          lg: {
            trigger: 'px-3 py-2 text-sm gap-2',
            leadingIcon: 'size-5',
            leadingAvatarSize: '2xs'
          },
          xl: {
            trigger: 'px-3 py-2 text-base gap-2',
            leadingIcon: 'size-6',
            leadingAvatarSize: 'xs'
          }
        }
      },
      compoundVariants: [
        {
          orientation: 'horizontal',
          variant: 'pill',
          class: {
            indicator: 'inset-y-1'
          }
        },
        {
          orientation: 'horizontal',
          variant: 'link',
          class: {
            list: 'border-b -mb-px',
            indicator: '-bottom-px h-px'
          }
        },
        {
          orientation: 'vertical',
          variant: 'pill',
          class: {
            indicator: 'inset-x-1',
            list: 'items-center'
          }
        },
        {
          orientation: 'vertical',
          variant: 'link',
          class: {
            list: 'border-s -ms-px',
            indicator: '-start-px w-px'
          }
        },
        {
          color: 'primary',
          variant: 'pill',
          class: {
            indicator: 'bg-card rounded-xl',
            trigger: 'data-[state=active]:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
          }
        },
        {
          color: 'neutral',
          variant: 'pill',
          class: {
            indicator: 'bg-inverted',
            trigger: 'data-[state=active]:text-inverted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverted'
          }
        },
        {
          color: 'primary',
          variant: 'link',
          class: {
            indicator: 'bg-primary',
            trigger: 'data-[state=active]:text-primary focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary'
          }
        },
        {
          color: 'neutral',
          variant: 'link',
          class: {
            indicator: 'bg-inverted',
            trigger: 'data-[state=active]:text-highlighted focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-inverted'
          }
        }
      ],
      defaultVariants: {
        color: 'primary',
        variant: 'pill',
        size: 'md'
      }
    }
  }
}
