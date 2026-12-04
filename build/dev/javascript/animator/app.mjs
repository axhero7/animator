//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { None, Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $keyed from "../lustre/lustre/element/keyed.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import { atan2Deg as atan2_deg } from "./math_ffi.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(library, source, code_open, shape_slider, speed, paused, error, select_version, symmetry, mirror, glow, grid, clock, end_clock, hover, pinned) {
    super();
    this.library = library;
    this.source = source;
    this.code_open = code_open;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.paused = paused;
    this.error = error;
    this.select_version = select_version;
    this.symmetry = symmetry;
    this.mirror = mirror;
    this.glow = glow;
    this.grid = grid;
    this.clock = clock;
    this.end_clock = end_clock;
    this.hover = hover;
    this.pinned = pinned;
  }
}
export const Model$Model = (library, source, code_open, shape_slider, speed, paused, error, select_version, symmetry, mirror, glow, grid, clock, end_clock, hover, pinned) =>
  new Model(library,
  source,
  code_open,
  shape_slider,
  speed,
  paused,
  error,
  select_version,
  symmetry,
  mirror,
  glow,
  grid,
  clock,
  end_clock,
  hover,
  pinned);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$library = (value) => value.library;
export const Model$Model$0 = (value) => value.library;
export const Model$Model$source = (value) => value.source;
export const Model$Model$1 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$2 = (value) => value.code_open;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$paused = (value) => value.paused;
export const Model$Model$5 = (value) => value.paused;
export const Model$Model$error = (value) => value.error;
export const Model$Model$6 = (value) => value.error;
export const Model$Model$select_version = (value) => value.select_version;
export const Model$Model$7 = (value) => value.select_version;
export const Model$Model$symmetry = (value) => value.symmetry;
export const Model$Model$8 = (value) => value.symmetry;
export const Model$Model$mirror = (value) => value.mirror;
export const Model$Model$9 = (value) => value.mirror;
export const Model$Model$glow = (value) => value.glow;
export const Model$Model$10 = (value) => value.glow;
export const Model$Model$grid = (value) => value.grid;
export const Model$Model$11 = (value) => value.grid;
export const Model$Model$clock = (value) => value.clock;
export const Model$Model$12 = (value) => value.clock;
export const Model$Model$end_clock = (value) => value.end_clock;
export const Model$Model$13 = (value) => value.end_clock;
export const Model$Model$hover = (value) => value.hover;
export const Model$Model$14 = (value) => value.hover;
export const Model$Model$pinned = (value) => value.pinned;
export const Model$Model$15 = (value) => value.pinned;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class TogglePause extends $CustomType {}
export const Msg$TogglePause$const = new TogglePause();
export const Msg$TogglePause = () => Msg$TogglePause$const;
export const Msg$isTogglePause = (value) => value instanceof TogglePause;

export class ResetClock extends $CustomType {}
export const Msg$ResetClock$const = new ResetClock();
export const Msg$ResetClock = () => Msg$ResetClock$const;
export const Msg$isResetClock = (value) => value instanceof ResetClock;

export class ScrubClock extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ScrubClock = ($0) => new ScrubClock($0);
export const Msg$isScrubClock = (value) => value instanceof ScrubClock;
export const Msg$ScrubClock$0 = (value) => value[0];

export class TimeUpdated extends $CustomType {
  constructor($0, $1) {
    super();
    this[0] = $0;
    this[1] = $1;
  }
}
export const Msg$TimeUpdated = ($0, $1) => new TimeUpdated($0, $1);
export const Msg$isTimeUpdated = (value) => value instanceof TimeUpdated;
export const Msg$TimeUpdated$0 = (value) => value[0];
export const Msg$TimeUpdated$1 = (value) => value[1];

export class SetSymmetry extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSymmetry = ($0) => new SetSymmetry($0);
export const Msg$isSetSymmetry = (value) => value instanceof SetSymmetry;
export const Msg$SetSymmetry$0 = (value) => value[0];

export class ToggleMirror extends $CustomType {}
export const Msg$ToggleMirror$const = new ToggleMirror();
export const Msg$ToggleMirror = () => Msg$ToggleMirror$const;
export const Msg$isToggleMirror = (value) => value instanceof ToggleMirror;

export class ToggleGlow extends $CustomType {}
export const Msg$ToggleGlow$const = new ToggleGlow();
export const Msg$ToggleGlow = () => Msg$ToggleGlow$const;
export const Msg$isToggleGlow = (value) => value instanceof ToggleGlow;

export class ToggleGrid extends $CustomType {}
export const Msg$ToggleGrid$const = new ToggleGrid();
export const Msg$ToggleGrid = () => Msg$ToggleGrid$const;
export const Msg$isToggleGrid = (value) => value instanceof ToggleGrid;

export class PointerMoved extends $CustomType {
  constructor($0, $1, $2) {
    super();
    this[0] = $0;
    this[1] = $1;
    this[2] = $2;
  }
}
export const Msg$PointerMoved = ($0, $1, $2) => new PointerMoved($0, $1, $2);
export const Msg$isPointerMoved = (value) => value instanceof PointerMoved;
export const Msg$PointerMoved$0 = (value) => value[0];
export const Msg$PointerMoved$1 = (value) => value[1];
export const Msg$PointerMoved$2 = (value) => value[2];

export class PointerClicked extends $CustomType {
  constructor($0, $1) {
    super();
    this[0] = $0;
    this[1] = $1;
  }
}
export const Msg$PointerClicked = ($0, $1) => new PointerClicked($0, $1);
export const Msg$isPointerClicked = (value) => value instanceof PointerClicked;
export const Msg$PointerClicked$0 = (value) => value[0];
export const Msg$PointerClicked$1 = (value) => value[1];

export class ClearPin extends $CustomType {}
export const Msg$ClearPin$const = new ClearPin();
export const Msg$ClearPin = () => Msg$ClearPin$const;
export const Msg$isClearPin = (value) => value instanceof ClearPin;

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NewDrawingNamed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NewDrawingNamed = ($0) => new NewDrawingNamed($0);
export const Msg$isNewDrawingNamed = (value) =>
  value instanceof NewDrawingNamed;
export const Msg$NewDrawingNamed$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const initial_speed = 1.0;

const initial_shape_slider = 50;

const stroke_color = "#e8d8b0";

const new_drawing_value = "__new__";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://axhero7.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function eval_and_render(shape_slider, source) {
  let $ = run_source(shape_slider, source);
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      Option$None$const,
      $list.map(
        paths,
        (path) => { return $render.render_path(path, stroke_color); },
      ),
    ];
  } else {
    let msg = $[0];
    return [new Some(msg), $List$Empty$const];
  }
}

export function init(_) {
  let library = $data.load();
  let source = $data.current_source(library);
  let $ = eval_and_render(initial_shape_slider, source);
  let err = $[0];
  let rendered = $[1];
  let model = new Model(
    library,
    source,
    true,
    initial_shape_slider,
    initial_speed,
    false,
    err,
    0,
    1,
    false,
    false,
    false,
    0.0,
    0.0,
    Option$None$const,
    Option$None$const,
  );
  return [
    model,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from(
            (dispatch) => {
              $render.on_time_update(
                (cur, end) => { return dispatch(new TimeUpdated(cur, end)); },
              );
              $render.on_pointer_update(
                (x, y, inside) => {
                  return dispatch(new PointerMoved(x, y, inside));
                },
                (x, y) => { return dispatch(new PointerClicked(x, y)); },
              );
              $render.set_symmetry(1, false);
              $render.set_glow(false);
              $render.set_grid(false);
              $render.set_speed(initial_speed);
              $render.reset_clock();
              return $render.set_drawing(rendered);
            },
          ),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

function parse_int(raw) {
  let $ = $int.parse(raw);
  if ($ instanceof Ok) {
    return $;
  } else {
    let _pipe = $float.parse(raw);
    return $result.map(_pipe, $float.round);
  }
}

function parse_float(raw) {
  let $ = $float.parse(raw);
  if ($ instanceof Ok) {
    return $;
  } else {
    let _pipe = $int.parse(raw);
    return $result.map(_pipe, $int.to_float);
  }
}

function open_drawing(model, name) {
  let $ = $data.find_source(model.library, name);
  if ($ instanceof Ok) {
    let source = $[0];
    let library = $data.set_current(model.library, name);
    let $1 = eval_and_render(model.shape_slider, source);
    let err = $1[0];
    let rendered = $1[1];
    return [
      new Model(
        library,
        source,
        model.code_open,
        model.shape_slider,
        model.speed,
        model.paused,
        err,
        model.select_version,
        model.symmetry,
        model.mirror,
        model.glow,
        model.grid,
        model.clock,
        model.end_clock,
        model.hover,
        model.pinned,
      ),
      $effect.batch(
        listPrepend(
          $editor.mount(source, (var0) => { return new SetCode(var0); }),
          listPrepend(
            $effect.from(
              (_) => {
                $data.save(library);
                $render.reset_clock();
                return $render.set_drawing(rendered);
              },
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ];
  } else {
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.shape_slider,
        model.speed,
        model.paused,
        model.error,
        model.select_version + 1,
        model.symmetry,
        model.mirror,
        model.glow,
        model.grid,
        model.clock,
        model.end_clock,
        model.hover,
        model.pinned,
      ),
      $effect.none(),
    ];
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let library = $data.update_current_source(model.library, text);
    let $ = eval_and_render(model.shape_slider, text);
    let err = $[0];
    let rendered = $[1];
    return [
      new Model(
        library,
        text,
        model.code_open,
        model.shape_slider,
        model.speed,
        model.paused,
        err,
        model.select_version,
        model.symmetry,
        model.mirror,
        model.glow,
        model.grid,
        model.clock,
        model.end_clock,
        model.hover,
        model.pinned,
      ),
      $effect.from(
        (_) => {
          $data.save(library);
          return $render.set_drawing(rendered);
        },
      ),
    ];
  } else if (msg instanceof SetShapeSlider) {
    let raw = msg[0];
    let $ = parse_int(raw);
    if ($ instanceof Ok) {
      let value = $[0];
      let $1 = value === model.shape_slider;
      if ($1) {
        return [model, $effect.none()];
      } else {
        let $2 = eval_and_render(value, model.source);
        let err = $2[0];
        let rendered = $2[1];
        return [
          new Model(
            model.library,
            model.source,
            model.code_open,
            value,
            model.speed,
            model.paused,
            err,
            model.select_version,
            model.symmetry,
            model.mirror,
            model.glow,
            model.grid,
            model.clock,
            model.end_clock,
            model.hover,
            model.pinned,
          ),
          $effect.from((_) => { return $render.set_drawing(rendered); }),
        ];
      }
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let raw = msg[0];
    let $ = parse_float(raw);
    if ($ instanceof Ok) {
      let rate = $[0];
      let $1 = (rate === model.speed) && !model.paused;
      if ($1) {
        return [model, $effect.none()];
      } else {
        return [
          new Model(
            model.library,
            model.source,
            model.code_open,
            model.shape_slider,
            rate,
            false,
            model.error,
            model.select_version,
            model.symmetry,
            model.mirror,
            model.glow,
            model.grid,
            model.clock,
            model.end_clock,
            model.hover,
            model.pinned,
          ),
          $effect.from((_) => { return $render.set_speed(rate); }),
        ];
      }
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof TogglePause) {
    let $ = model.paused;
    if ($) {
      let _block;
      let $1 = model.speed === 0.0;
      if ($1) {
        _block = initial_speed;
      } else {
        _block = model.speed;
      }
      let resume_speed = _block;
      return [
        new Model(
          model.library,
          model.source,
          model.code_open,
          model.shape_slider,
          resume_speed,
          false,
          model.error,
          model.select_version,
          model.symmetry,
          model.mirror,
          model.glow,
          model.grid,
          model.clock,
          model.end_clock,
          model.hover,
          model.pinned,
        ),
        $effect.from((_) => { return $render.set_speed(resume_speed); }),
      ];
    } else {
      return [
        new Model(
          model.library,
          model.source,
          model.code_open,
          model.shape_slider,
          model.speed,
          true,
          model.error,
          model.select_version,
          model.symmetry,
          model.mirror,
          model.glow,
          model.grid,
          model.clock,
          model.end_clock,
          model.hover,
          model.pinned,
        ),
        $effect.from((_) => { return $render.set_speed(0.0); }),
      ];
    }
  } else if (msg instanceof ResetClock) {
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.shape_slider,
        model.speed,
        model.paused,
        model.error,
        model.select_version,
        model.symmetry,
        model.mirror,
        model.glow,
        model.grid,
        0.0,
        model.end_clock,
        model.hover,
        model.pinned,
      ),
      $effect.from((_) => { return $render.reset_clock(); }),
    ];
  } else if (msg instanceof ScrubClock) {
    let raw = msg[0];
    let $ = parse_float(raw);
    if ($ instanceof Ok) {
      let t = $[0];
      return [
        new Model(
          model.library,
          model.source,
          model.code_open,
          model.shape_slider,
          model.speed,
          model.paused,
          model.error,
          model.select_version,
          model.symmetry,
          model.mirror,
          model.glow,
          model.grid,
          t,
          model.end_clock,
          model.hover,
          model.pinned,
        ),
        $effect.from((_) => { return $render.set_clock(t); }),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof TimeUpdated) {
    let cur = msg[0];
    let end = msg[1];
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.shape_slider,
        model.speed,
        model.paused,
        model.error,
        model.select_version,
        model.symmetry,
        model.mirror,
        model.glow,
        model.grid,
        cur,
        end,
        model.hover,
        model.pinned,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetSymmetry) {
    let raw = msg[0];
    let $ = parse_int(raw);
    if ($ instanceof Ok) {
      let folds = $[0];
      let clamped = $int.clamp(folds, 1, 12);
      return [
        new Model(
          model.library,
          model.source,
          model.code_open,
          model.shape_slider,
          model.speed,
          model.paused,
          model.error,
          model.select_version,
          clamped,
          model.mirror,
          model.glow,
          model.grid,
          model.clock,
          model.end_clock,
          model.hover,
          model.pinned,
        ),
        $effect.from(
          (_) => { return $render.set_symmetry(clamped, model.mirror); },
        ),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof ToggleMirror) {
    let next = !model.mirror;
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.shape_slider,
        model.speed,
        model.paused,
        model.error,
        model.select_version,
        model.symmetry,
        next,
        model.glow,
        model.grid,
        model.clock,
        model.end_clock,
        model.hover,
        model.pinned,
      ),
      $effect.from(
        (_) => { return $render.set_symmetry(model.symmetry, next); },
      ),
    ];
  } else if (msg instanceof ToggleGlow) {
    let next = !model.glow;
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.shape_slider,
        model.speed,
        model.paused,
        model.error,
        model.select_version,
        model.symmetry,
        model.mirror,
        next,
        model.grid,
        model.clock,
        model.end_clock,
        model.hover,
        model.pinned,
      ),
      $effect.from((_) => { return $render.set_glow(next); }),
    ];
  } else if (msg instanceof ToggleGrid) {
    let next = !model.grid;
    let _block;
    if (next) {
      _block = model.pinned;
    } else {
      _block = Option$None$const;
    }
    let pinned = _block;
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.shape_slider,
        model.speed,
        model.paused,
        model.error,
        model.select_version,
        model.symmetry,
        model.mirror,
        model.glow,
        next,
        model.clock,
        model.end_clock,
        model.hover,
        pinned,
      ),
      $effect.from((_) => { return $render.set_grid(next); }),
    ];
  } else if (msg instanceof PointerMoved) {
    let x = msg[0];
    let y = msg[1];
    let inside = msg[2];
    if (inside) {
      return [
        new Model(
          model.library,
          model.source,
          model.code_open,
          model.shape_slider,
          model.speed,
          model.paused,
          model.error,
          model.select_version,
          model.symmetry,
          model.mirror,
          model.glow,
          model.grid,
          model.clock,
          model.end_clock,
          new Some([x, y]),
          model.pinned,
        ),
        $effect.none(),
      ];
    } else {
      return [
        new Model(
          model.library,
          model.source,
          model.code_open,
          model.shape_slider,
          model.speed,
          model.paused,
          model.error,
          model.select_version,
          model.symmetry,
          model.mirror,
          model.glow,
          model.grid,
          model.clock,
          model.end_clock,
          Option$None$const,
          model.pinned,
        ),
        $effect.none(),
      ];
    }
  } else if (msg instanceof PointerClicked) {
    let x = msg[0];
    let y = msg[1];
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.shape_slider,
        model.speed,
        model.paused,
        model.error,
        model.select_version,
        model.symmetry,
        model.mirror,
        model.glow,
        model.grid,
        model.clock,
        model.end_clock,
        model.hover,
        new Some([x, y]),
      ),
      $effect.none(),
    ];
  } else if (msg instanceof ClearPin) {
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.shape_slider,
        model.speed,
        model.paused,
        model.error,
        model.select_version,
        model.symmetry,
        model.mirror,
        model.glow,
        model.grid,
        model.clock,
        model.end_clock,
        model.hover,
        Option$None$const,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SelectDrawing) {
    let choice = msg[0];
    let $ = choice === new_drawing_value;
    if ($) {
      return [
        model,
        $effect.from(
          (dispatch) => {
            return dispatch(new NewDrawingNamed($data.prompt_drawing_name()));
          },
        ),
      ];
    } else {
      return open_drawing(model, choice);
    }
  } else if (msg instanceof NewDrawingNamed) {
    let raw_name = msg[0];
    let name = $string.trim(raw_name);
    let $ = (name === "") || (name === new_drawing_value);
    if ($) {
      return [
        new Model(
          model.library,
          model.source,
          model.code_open,
          model.shape_slider,
          model.speed,
          model.paused,
          model.error,
          model.select_version + 1,
          model.symmetry,
          model.mirror,
          model.glow,
          model.grid,
          model.clock,
          model.end_clock,
          model.hover,
          model.pinned,
        ),
        $effect.none(),
      ];
    } else {
      let $1 = $data.has_drawing(model.library, name);
      if ($1) {
        return open_drawing(
          new Model(
            model.library,
            model.source,
            model.code_open,
            model.shape_slider,
            model.speed,
            model.paused,
            model.error,
            model.select_version + 1,
            model.symmetry,
            model.mirror,
            model.glow,
            model.grid,
            model.clock,
            model.end_clock,
            model.hover,
            model.pinned,
          ),
          name,
        );
      } else {
        let source = $data.starter_code;
        let library = $data.add_drawing(model.library, name, source);
        let $2 = eval_and_render(model.shape_slider, source);
        let err = $2[0];
        let rendered = $2[1];
        return [
          new Model(
            library,
            source,
            model.code_open,
            model.shape_slider,
            model.speed,
            model.paused,
            err,
            model.select_version + 1,
            model.symmetry,
            model.mirror,
            model.glow,
            model.grid,
            model.clock,
            model.end_clock,
            model.hover,
            model.pinned,
          ),
          $effect.batch(
            listPrepend(
              $editor.mount(source, (var0) => { return new SetCode(var0); }),
              listPrepend(
                $effect.from(
                  (_) => {
                    $data.save(library);
                    $render.reset_clock();
                    return $render.set_drawing(rendered);
                  },
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ];
      }
    }
  } else {
    return [
      new Model(
        model.library,
        model.source,
        !model.code_open,
        model.shape_slider,
        model.speed,
        model.paused,
        model.error,
        model.select_version,
        model.symmetry,
        model.mirror,
        model.glow,
        model.grid,
        model.clock,
        model.end_clock,
        model.hover,
        model.pinned,
      ),
      $effect.none(),
    ];
  }
}

function view_toggle_btn(label, tooltip, active, on_click) {
  let _block;
  if (active) {
    _block = "toggle-btn active";
  } else {
    _block = "toggle-btn";
  }
  let cls = _block;
  return $html.button(
    listPrepend(
      $attr.class$(cls),
      listPrepend(
        $attr.attribute("title", tooltip),
        listPrepend(
          $attr.attribute(
            "aria-pressed",
            (() => {
              if (active) {
                return "true";
              } else {
                return "false";
              }
            })(),
          ),
          listPrepend($event.on_click(on_click), $List$Empty$const),
        ),
      ),
    ),
    listPrepend($html.text(label), $List$Empty$const),
  );
}

function format_speed(rate) {
  let tenths = $float.round(rate * 10.0);
  let _block;
  let $ = tenths < 0;
  if ($) {
    _block = "-";
  } else {
    _block = "";
  }
  let sign = _block;
  let abs_tenths = $int.absolute_value(tenths);
  let whole = globalThis.Math.trunc(abs_tenths / 10);
  let frac = abs_tenths % 10;
  return (((sign + $int.to_string(whole)) + ".") + $int.to_string(frac)) + "×";
}

function view_drawing_select(model) {
  let drawing_options = $list.map(
    model.library.drawings,
    (d) => {
      return $html.option(
        listPrepend(
          $attr.value(d.name),
          listPrepend(
            $attr.selected(d.name === model.library.current),
            $List$Empty$const,
          ),
        ),
        d.name,
      );
    },
  );
  let new_option = $html.option(
    listPrepend(
      $attr.value(new_drawing_value),
      listPrepend($attr.selected(false), $List$Empty$const),
    ),
    "New drawing...",
  );
  let options = $list.append(
    drawing_options,
    listPrepend(new_option, $List$Empty$const),
  );
  return $html.label(
    listPrepend($attr.class$("select-group"), $List$Empty$const),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("control-label"), $List$Empty$const),
        listPrepend($html.text("Drawing"), $List$Empty$const),
      ),
      listPrepend(
        $keyed.div(
          listPrepend($attr.class$("select-wrap"), $List$Empty$const),
          listPrepend(
            [
              $int.to_string(model.select_version),
              $html.select(
                listPrepend(
                  $attr.class$("drawing-select"),
                  listPrepend(
                    $attr.attribute("data-test-id", "drawing-select"),
                    listPrepend(
                      $attr.value(model.library.current),
                      listPrepend(
                        $event.on_change(
                          (var0) => { return new SelectDrawing(var0); },
                        ),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                ),
                options,
              ),
            ],
            $List$Empty$const,
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_controls(model) {
  let _block;
  let $ = model.paused;
  if ($) {
    _block = 0.0;
  } else {
    _block = model.speed;
  }
  let effective_speed = _block;
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("controls-row"), $List$Empty$const),
        listPrepend(
          view_drawing_select(model),
          listPrepend(
            $html.label(
              listPrepend($attr.class$("slider-group"), $List$Empty$const),
              listPrepend(
                $html.span(
                  listPrepend($attr.class$("control-label"), $List$Empty$const),
                  listPrepend($html.text("Shape"), $List$Empty$const),
                ),
                listPrepend(
                  $html.input(
                    listPrepend(
                      $attr.type_("range"),
                      listPrepend(
                        $attr.class$("slider"),
                        listPrepend(
                          $attr.min("0"),
                          listPrepend(
                            $attr.max("100"),
                            listPrepend(
                              $attr.step("1"),
                              listPrepend(
                                $attr.value($int.to_string(model.shape_slider)),
                                listPrepend(
                                  $attr.attribute(
                                    "data-test-id",
                                    "shape-slider",
                                  ),
                                  listPrepend(
                                    $event.on_input(
                                      (var0) => {
                                        return new SetShapeSlider(var0);
                                      },
                                    ),
                                    listPrepend(
                                      $event.on_change(
                                        (var0) => {
                                          return new SetShapeSlider(var0);
                                        },
                                      ),
                                      $List$Empty$const,
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  listPrepend(
                    $html.span(
                      listPrepend(
                        $attr.class$("slider-value"),
                        $List$Empty$const,
                      ),
                      listPrepend(
                        $html.text($int.to_string(model.shape_slider)),
                        $List$Empty$const,
                      ),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            listPrepend(
              $html.label(
                listPrepend($attr.class$("slider-group"), $List$Empty$const),
                listPrepend(
                  $html.span(
                    listPrepend(
                      $attr.class$("control-label"),
                      $List$Empty$const,
                    ),
                    listPrepend($html.text("Speed"), $List$Empty$const),
                  ),
                  listPrepend(
                    $html.input(
                      listPrepend(
                        $attr.type_("range"),
                        listPrepend(
                          $attr.class$("slider"),
                          listPrepend(
                            $attr.min("-4"),
                            listPrepend(
                              $attr.max("4"),
                              listPrepend(
                                $attr.step("0.1"),
                                listPrepend(
                                  $attr.value($float.to_string(model.speed)),
                                  listPrepend(
                                    $attr.attribute(
                                      "data-test-id",
                                      "speed-slider",
                                    ),
                                    listPrepend(
                                      $event.on_input(
                                        (var0) => { return new SetSpeed(var0); },
                                      ),
                                      listPrepend(
                                        $event.on_change(
                                          (var0) => {
                                            return new SetSpeed(var0);
                                          },
                                        ),
                                        $List$Empty$const,
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                    listPrepend(
                      $html.span(
                        listPrepend(
                          $attr.class$("slider-value"),
                          $List$Empty$const,
                        ),
                        listPrepend(
                          $html.text(format_speed(effective_speed)),
                          $List$Empty$const,
                        ),
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("controls-row lab-row"), $List$Empty$const),
          listPrepend(
            $html.label(
              listPrepend(
                $attr.class$("slider-group symmetry-group"),
                $List$Empty$const,
              ),
              listPrepend(
                $html.span(
                  listPrepend($attr.class$("control-label"), $List$Empty$const),
                  listPrepend($html.text("Symmetry"), $List$Empty$const),
                ),
                listPrepend(
                  $html.input(
                    listPrepend(
                      $attr.type_("range"),
                      listPrepend(
                        $attr.class$("slider"),
                        listPrepend(
                          $attr.min("1"),
                          listPrepend(
                            $attr.max("12"),
                            listPrepend(
                              $attr.step("1"),
                              listPrepend(
                                $attr.value($int.to_string(model.symmetry)),
                                listPrepend(
                                  $attr.attribute(
                                    "aria-label",
                                    "Kaleidoscope symmetry folds",
                                  ),
                                  listPrepend(
                                    $event.on_input(
                                      (var0) => { return new SetSymmetry(var0); },
                                    ),
                                    listPrepend(
                                      $event.on_change(
                                        (var0) => {
                                          return new SetSymmetry(var0);
                                        },
                                      ),
                                      $List$Empty$const,
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  listPrepend(
                    $html.span(
                      listPrepend(
                        $attr.class$("slider-value"),
                        $List$Empty$const,
                      ),
                      listPrepend(
                        $html.text($int.to_string(model.symmetry) + "×"),
                        $List$Empty$const,
                      ),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            listPrepend(
              $html.div(
                listPrepend($attr.class$("lab-toggles"), $List$Empty$const),
                listPrepend(
                  view_toggle_btn(
                    "Mirror",
                    "Reflect each symmetry fold across the vertical axis",
                    model.mirror,
                    Msg$ToggleMirror$const,
                  ),
                  listPrepend(
                    view_toggle_btn(
                      "Glow",
                      "Enable luminous neon glow effect",
                      model.glow,
                      Msg$ToggleGlow$const,
                    ),
                    listPrepend(
                      view_toggle_btn(
                        "Grid",
                        "Show world-coordinate grid and symmetry guides",
                        model.grid,
                        Msg$ToggleGrid$const,
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function format_seconds(tenths_f) {
  let tenths = $int.max(0, $float.round(tenths_f));
  let whole = globalThis.Math.trunc(tenths / 10);
  let frac = tenths % 10;
  return (($int.to_string(whole) + ".") + $int.to_string(frac)) + "s";
}

function view_timeline(model) {
  let _block;
  let $ = model.paused;
  if ($) {
    _block = "▶";
  } else {
    _block = "⏸";
  }
  let pause_icon = _block;
  let _block$1;
  let $1 = model.paused;
  if ($1) {
    _block$1 = "Play";
  } else {
    _block$1 = "Pause";
  }
  let pause_title = _block$1;
  let _block$2;
  let $2 = model.end_clock > 0.0;
  if ($2) {
    _block$2 = model.end_clock;
  } else {
    _block$2 = 1.0;
  }
  let max_t = _block$2;
  return $html.div(
    listPrepend($attr.class$("timeline-bar"), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("playback-buttons"), $List$Empty$const),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$("icon-btn"),
              listPrepend(
                $attr.attribute("title", pause_title),
                listPrepend(
                  $attr.attribute("aria-label", pause_title),
                  listPrepend(
                    $event.on_click(Msg$TogglePause$const),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            listPrepend($html.text(pause_icon), $List$Empty$const),
          ),
          listPrepend(
            $html.button(
              listPrepend(
                $attr.class$("icon-btn"),
                listPrepend(
                  $attr.attribute("title", "Restart animation"),
                  listPrepend(
                    $attr.attribute("aria-label", "Restart animation"),
                    listPrepend(
                      $event.on_click(Msg$ResetClock$const),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
              listPrepend($html.text("↺"), $List$Empty$const),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.type_("range"),
            listPrepend(
              $attr.class$("slider timeline-slider"),
              listPrepend(
                $attr.min("0"),
                listPrepend(
                  $attr.max($float.to_string(max_t)),
                  listPrepend(
                    $attr.step("0.1"),
                    listPrepend(
                      $attr.value($float.to_string(model.clock)),
                      listPrepend(
                        $attr.attribute("aria-label", "Animation timeline"),
                        listPrepend(
                          $event.on_input(
                            (var0) => { return new ScrubClock(var0); },
                          ),
                          listPrepend(
                            $event.on_change(
                              (var0) => { return new ScrubClock(var0); },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        listPrepend(
          $html.span(
            listPrepend($attr.class$("timeline-readout"), $List$Empty$const),
            listPrepend(
              $html.text(
                (format_seconds(model.clock) + " / ") + format_seconds(
                  model.end_clock,
                ),
              ),
              $List$Empty$const,
            ),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_error(error) {
  if (error instanceof Some) {
    let msg = error[0];
    return $html.div(
      listPrepend(
        $attr.class$("error-banner"),
        listPrepend($attr.attribute("role", "alert"), $List$Empty$const),
      ),
      listPrepend(
        $html.span(
          listPrepend($attr.class$("error-label"), $List$Empty$const),
          listPrepend($html.text("Error"), $List$Empty$const),
        ),
        listPrepend(
          $html.pre(
            listPrepend($attr.class$("error-text"), $List$Empty$const),
            listPrepend($html.text(msg), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
      ),
    );
  } else {
    return $element.none();
  }
}

function view_coord_hud(model) {
  let $ = model.hover;
  let $1 = model.pinned;
  let $2 = model.grid;
  if ($ instanceof None && $1 instanceof None && !$2) {
    return $element.none();
  } else {
    return $html.div(
      listPrepend($attr.class$("coord-hud"), $List$Empty$const),
      listPrepend(
        (() => {
          let $3 = model.hover;
          if ($3 instanceof Some) {
            let x = $3[0][0];
            let y = $3[0][1];
            let fx = $int.to_float(x);
            let fy = $int.to_float(y);
            let _block;
            let _pipe = $float.square_root((fx * fx) + (fy * fy));
            let _pipe$1 = $result.unwrap(_pipe, 0.0);
            _block = $float.round(_pipe$1);
            let r = _block;
            let deg = $float.round(atan2_deg(fy, fx));
            return $html.span(
              listPrepend($attr.class$("coord-pill"), $List$Empty$const),
              listPrepend(
                $html.text(
                  ((((((("Point(" + $int.to_string(x)) + ", ") + $int.to_string(
                    y,
                  )) + ")  ·  r=") + $int.to_string(r)) + "  θ=") + $int.to_string(
                    deg,
                  )) + "°",
                ),
                $List$Empty$const,
              ),
            );
          } else {
            let $4 = model.grid;
            if ($4) {
              return $html.span(
                listPrepend(
                  $attr.class$("coord-pill coord-pill-muted"),
                  $List$Empty$const,
                ),
                listPrepend(
                  $html.text("Hover canvas to inspect · Click to pin Point"),
                  $List$Empty$const,
                ),
              );
            } else {
              return $element.none();
            }
          }
        })(),
        listPrepend(
          (() => {
            let $3 = model.pinned;
            if ($3 instanceof Some) {
              let px = $3[0][0];
              let py = $3[0][1];
              return $html.span(
                listPrepend(
                  $attr.class$("coord-pill coord-pill-pin"),
                  $List$Empty$const,
                ),
                listPrepend(
                  $html.text(
                    ((("Pinned: Point(" + $int.to_string(px)) + ", ") + $int.to_string(
                      py,
                    )) + ")",
                  ),
                  listPrepend(
                    $html.button(
                      listPrepend(
                        $attr.class$("pin-clear"),
                        listPrepend(
                          $attr.attribute("title", "Clear pinned point"),
                          listPrepend(
                            $event.on_click(Msg$ClearPin$const),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                      listPrepend($html.text("×"), $List$Empty$const),
                    ),
                    $List$Empty$const,
                  ),
                ),
              );
            } else {
              return $element.none();
            }
          })(),
          $List$Empty$const,
        ),
      ),
    );
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("right-col"), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("canvas-area"), $List$Empty$const),
        listPrepend(
          view_reveal_code(model),
          listPrepend(
            view_coord_hud(model),
            listPrepend(
              $html.canvas(
                listPrepend(
                  $attr.id("animation-canvas"),
                  listPrepend($attr.class$("canvas"), $List$Empty$const),
                ),
              ),
              listPrepend(view_error(model.error), $List$Empty$const),
            ),
          ),
        ),
      ),
      listPrepend(
        view_timeline(model),
        listPrepend(view_controls(model), $List$Empty$const),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      755,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 22532,
        end: 22581,
        pattern_start: 22543,
        pattern_end: 22548
      }
    )
  }
  return undefined;
}
