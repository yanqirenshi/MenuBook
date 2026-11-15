import * as React from 'react';
import Box from '@mui/material/Box';

// 選択中とホバー中の白い枠の周りの縁取りの太さ (px)。
const ITEM_BORDER = 4;

export default function Item (props) {
    const item = props.data;
    const is_selected = props.selected;
    const onClick = props.onClick;
    const theme_color = props.theme_color;

    const [is_hover, setIsHover] = React.useState(false);

    const is_expanded = is_hover || is_selected;

    return (
        <Box title={item.label}
             sx={{
                 width: boxWidth(is_hover, is_selected, 33),
                 // 利用側の box-sizing に左右されないように、border-box に固定する。
                 boxSizing: 'border-box',
                 // 選択中とホバー中は、白い枠を 33px にし、その周りに 4px の縁取り (外の枠の背景) を付ける。
                 // そのぶん外の枠を上下に 4px ずつ広げ (41px)、上下の margin -4px で打ち消して、
                 // 1 行の高さは 33px のままにする (ホバーしても、並びがずれない)。
                 // 上下に広げず 33px の中に padding 4px を取ると、白い枠が 25px になり、文字の上下の余白がほぼ 0 になる。
                 height: is_expanded ? 33 + ITEM_BORDER * 2 : 33,
                 // margin は、数値で渡すと MUI の spacing (8px 単位) になるので、px の文字列で渡す。
                 marginTop:    is_expanded ? `-${ITEM_BORDER}px` : 0,
                 marginBottom: is_expanded ? `-${ITEM_BORDER}px` : 0,
                 padding: `${ITEM_BORDER}px`,
                 background: `rgba(${theme_color.r}, ${theme_color.g}, ${theme_color.b}, 1.0)`,
                 borderRadius: '5px',
                 marginLeft: 'auto',
                 marginRight: 'auto',
             }}
             onClick={()=> onClick(item)}
             onMouseEnter={()=> setIsHover(true)}
             onMouseLeave={()=> setIsHover(false)}>


          <Box sx={{
              background: background(is_hover, is_selected, theme_color),
              width: boxWidth(is_hover, is_selected, '100%'),
              height:'100%',
              boxSizing: 'border-box',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: (item.icon && is_expanded) ? '8px' : 0,
              borderRadius: '4px',
              padding: is_expanded ? '0px 11px 0px 11px' : 0,

              color: color(is_hover, is_selected, theme_color),
              whiteSpace: 'nowrap',
              fontWeight:'bold',
          }}>

            {item.icon &&
             <img src={item.icon}
                  alt={item.label}
                  style={{
                      width: 18,
                      height: 18,
                      // 利用側のリセット CSS (img { max-width: 100% } など) で
                      // アイコンが縮んだり、幅の計算から外れたりしないようにする。
                      maxWidth: 'none',
                      flexShrink: 0,
                      display: 'block',
                      // 背景が紫(未選択)のときは白っぽく、白背景(選択中)のときは元の色に
                      filter: is_selected ? 'none' : 'invert(1) brightness(1.5)',
                  }}/>}

            {item.icon
              ? (is_expanded && item.label)
              : (is_expanded ? item.label : item.label.substring(0,1))}

          </Box>

        </Box>
    );
}

// 選択中とホバー中は、中身(アイコン・文字・padding)がちょうど収まる幅にする。
// fit-content だと、メニューの幅で頭を抑えられたときに最小幅まで縮み、
// 足りないぶんが左右の padding から削られる。
function boxWidth (is_hover, is_selected, normal) {
    return (is_hover || is_selected) ? 'max-content' : normal;
}

function color (is_hover, is_selected, theme_color) {
    if (is_selected)
        return `rgba(${theme_color.r}, ${theme_color.g}, ${theme_color.b}, 1.0)`;

    return '#ffffff';
}

function background (is_hover, is_selected, theme_color) {
    if (is_selected)
        return '#ffffff';

    return `rgba(${theme_color.r}, ${theme_color.g}, ${theme_color.b}, 1.0)`;
}
