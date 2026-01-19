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

    checkbox: {
      slots: {
        base: '!w-[20px] !h-[20px] !rounded-[8px] !ring-[#1C337F]',
        label: 'text-[14px] text-[#1C337F]'
      }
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
        base: 'inline-flex items-center justify-center font-bold transition-all focus-visible:outline-0 disabled:cursor-not-allowed rounded-[20px]',
        leadingIcon: 'shrink-0',
        trailingIcon: 'shrink-0'
      },
      variants: {
        // ROZMIARY
        size: {
          // Small buttons (14px text) - ProductCard
          sm: 'h-[37px] px-6 py-2 text-[14px] leading-[150%] rounded-2xl gap-1 font-semibold',
          // Large buttons (16px text) - Home sections
          lg: 'px-6 py-3 text-[16px] leading-[150%] gap-2 font-medium text-[16px]',
          // Icon only
          icon: 'p-2'
        },

        // KOLORY
        color: {
          primary: '',
          secondary: '',
          triary: '',
          ghost: '',
          red: 'bg-[#D9214E] text-white hover:bg-[#AD1A3E] active:bg-[#971736] focus-visible:ring-2 focus-visible:ring-[#D9214E] focus-visible:ring-offset-2'
        },

        // WARIANTY
        variant: {
          // Solid (wypełnione)
          solid: '',
          // Outline (tylko obramowanie)
          outline: 'bg-transparent',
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
          class: '!bg-[#1C337F] !text-[#FEFDFD] hover:!bg-[#162865] hover:!text-[#FEFDFD] active:!bg-[#132358] focus-visible:ring-2 focus-visible:ring-[#1C337F] focus-visible:ring-offset-2'
        },
        {
          color: 'primary',
          variant: 'solid',
          class: {
            base: 'disabled:bg-[#D1D6E5] disabled:text-white disabled:opacity-100'
          }
        },

        // ========================================
        // PRIMARY GHOST
        // ========================================
        {
          color: 'primary',
          variant: 'ghost',
          class: '!bg-transparent text-[#1C337F] hover:bg-[#1C337F] hover:text-white focus-visible:ring-2 focus-visible:ring-[#1C337F] focus-visible:ring-offset-2 disabled:ring-0 disabled:bg-transparent disabled:text-[#1C337F] disabled:opacity-50 disabled:cursor-not-allowed'
        },

        // ========================================
        // SOLID BLUE
        // ========================================
        {
          color: 'blue',
          variant: 'solid',
          class: 'bg-[#1C337F] text-white hover:bg-transparent hover:ring-2 hover:ring-[#1C337F] hover:text-[#1C337F] focus-visible:ring-2 focus-visible:ring-[#1C337F] focus-visible:ring-offset-2 disabled:ring-0 disabled:bg-[#1C337F] disabled:text-white disabled:opacity-50 disabled:cursor-not-allowed'
        },

        // ========================================
        // ICON BUTTON
        // ========================================
        {
          color: 'ghost',
          variant: 'icon',
          class: 'rounded-full flex items-center justify-center text-primary hover:bg-gray-100 transition-all focus-visible:ring-2 focus-visible:ring-[#1C337F]'
        },

        // ========================================
        // ICON BUTTON GHOST
        // ========================================
        {
          color: 'white',
          variant: 'icon',
          class: 'rounded-full flex items-center justify-center text-primary hover:bg-gray-100 transition-all bg-white shadow-md focus-visible:ring-2 focus-visible:ring-[#1C337F] disabled:opacity-50 disabled:cursor-not-allowed'
        },

        // ========================================
        // PRIMARY OUTLINE
        // ========================================
        {
          color: 'primary',
          variant: 'outline',
          class: 'hover:!bg-[#1C337F] hover:!text-white !bg-transparent !ring-2 !ring-[#1C337F] focus-visible:ring-2 focus-visible:ring-[#1C337F] focus-visible:ring-offset-2'
        },

        // ========================================
        // PRIMARY OUTLINE WITHOUT HOVER
        // ========================================
        {
          color: 'primary-without-hover',
          variant: 'outline',
          class: '!bg-transparent !ring-1 !ring-[#1C337F]'
        },

        // ========================================
        // OUTLINE RED
        // ========================================
        {
          color: 'red',
          variant: 'outline',
          class: 'hover:!bg-[#D9214E] hover:!text-white text-[#D9214E] !bg-transparent !ring-2 !ring-[#D9214E]'
        },

        // ========================================
        // WHITE BUTTON
        // ========================================
        {
          color: 'white',
          variant: 'solid',
          class: 'bg-white text-black hover:bg-[#F4F6FB] active:bg-[#E8EAF2] focus-visible:ring-2 focus-visible:ring-[#1C337F] focus-visible:ring-offset-2'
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
        root: 'rounded-xl overflow-hidden !ring-0 shadow-[0px_0px_40px_4px_#1C337F1A]',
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
      },
      compoundVariants: [
        {
          color: 'primary',
          variant: 'outline',
          class: 'w-full ring-1 ring-[#1C337F] rounded-xl h-[48px] placeholder:text-[#1C337F] px-4'
        },
      ]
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
    },
    pricingPlan: {
      slots: {
        title: 'text-lg font-bold',
        titleWrapper: 'justify-center',
        footer: 'flex flex-col gap-2',
        priceWrapper: 'gap-0 !mt-0 items-center justify-center'
      }
    }
  }
}
