// The props are spelled out instead of svgr's `${props}` to keep the
// React-namespaced types the generated index has always used.
module.exports = function template(
  { interfaces, componentName, jsx },
  { tpl },
) {
  return tpl`
    ${interfaces}
    export const ${componentName} = React.forwardRef(
      function ${componentName}(
        props: React.SVGProps<SVGSVGElement>,
        ref?: React.Ref<SVGSVGElement>,
      ) {
        return ${jsx};
      }
    )
  `
}
