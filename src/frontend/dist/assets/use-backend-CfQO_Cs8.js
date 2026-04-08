var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentQuery, _currentQueryInitialState, _currentResult, _currentResultState, _currentResultOptions, _currentThenable, _selectError, _selectFn, _selectResult, _lastQueryWithDefinedData, _staleTimeoutId, _refetchIntervalId, _currentRefetchInterval, _trackedProps, _QueryObserver_instances, executeFetch_fn, updateStaleTimeout_fn, computeRefetchInterval_fn, updateRefetchInterval_fn, updateTimers_fn, clearStaleTimeout_fn, clearRefetchInterval_fn, updateQuery_fn, notify_fn, _a, _client2, _currentResult2, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn2, _b;
import { l as Subscribable, p as pendingThenable, n as resolveEnabled, s as shallowEqualObjects, o as resolveStaleTime, q as noop, t as environmentManager, v as isValidTimeout, w as timeUntilStale, x as timeoutManager, y as focusManager, z as fetchState, B as replaceData, C as notifyManager, D as hashKey, E as getDefaultState, r as reactExports, F as shouldThrowError, I as useQueryClient, c as createLucideIcon, g as useCartStore, h as useWishlistStore, j as jsxRuntimeExports, a as Link, m as motion, H as Heart, e as cn } from "./index-BREPpyIS.js";
var QueryObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _QueryObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentQuery);
    __privateAdd(this, _currentQueryInitialState);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentResultState);
    __privateAdd(this, _currentResultOptions);
    __privateAdd(this, _currentThenable);
    __privateAdd(this, _selectError);
    __privateAdd(this, _selectFn);
    __privateAdd(this, _selectResult);
    // This property keeps track of the last query with defined data.
    // It will be used to pass the previous data and query to the placeholder function between renders.
    __privateAdd(this, _lastQueryWithDefinedData);
    __privateAdd(this, _staleTimeoutId);
    __privateAdd(this, _refetchIntervalId);
    __privateAdd(this, _currentRefetchInterval);
    __privateAdd(this, _trackedProps, /* @__PURE__ */ new Set());
    this.options = options;
    __privateSet(this, _client, client);
    __privateSet(this, _selectError, null);
    __privateSet(this, _currentThenable, pendingThenable());
    this.bindMethods();
    this.setOptions(options);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      __privateGet(this, _currentQuery).addObserver(this);
      if (shouldFetchOnMount(__privateGet(this, _currentQuery), this.options)) {
        __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
      } else {
        this.updateResult();
      }
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.destroy();
    }
  }
  shouldFetchOnReconnect() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnReconnect
    );
  }
  shouldFetchOnWindowFocus() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnWindowFocus
    );
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set();
    __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
    __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
    __privateGet(this, _currentQuery).removeObserver(this);
  }
  setOptions(options) {
    const prevOptions = this.options;
    const prevQuery = __privateGet(this, _currentQuery);
    this.options = __privateGet(this, _client).defaultQueryOptions(options);
    if (this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== "boolean") {
      throw new Error(
        "Expected enabled to be a boolean or a callback that returns a boolean"
      );
    }
    __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
    __privateGet(this, _currentQuery).setOptions(this.options);
    if (prevOptions._defaulted && !shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getQueryCache().notify({
        type: "observerOptionsUpdated",
        query: __privateGet(this, _currentQuery),
        observer: this
      });
    }
    const mounted = this.hasListeners();
    if (mounted && shouldFetchOptionally(
      __privateGet(this, _currentQuery),
      prevQuery,
      this.options,
      prevOptions
    )) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
    this.updateResult();
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || resolveStaleTime(this.options.staleTime, __privateGet(this, _currentQuery)) !== resolveStaleTime(prevOptions.staleTime, __privateGet(this, _currentQuery)))) {
      __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
    }
    const nextRefetchInterval = __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this);
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || nextRefetchInterval !== __privateGet(this, _currentRefetchInterval))) {
      __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, nextRefetchInterval);
    }
  }
  getOptimisticResult(options) {
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), options);
    const result = this.createResult(query, options);
    if (shouldAssignObserverCurrentProperties(this, result)) {
      __privateSet(this, _currentResult, result);
      __privateSet(this, _currentResultOptions, this.options);
      __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    }
    return result;
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  trackResult(result, onPropTracked) {
    return new Proxy(result, {
      get: (target, key) => {
        this.trackProp(key);
        onPropTracked == null ? void 0 : onPropTracked(key);
        if (key === "promise") {
          this.trackProp("data");
          if (!this.options.experimental_prefetchInRender && __privateGet(this, _currentThenable).status === "pending") {
            __privateGet(this, _currentThenable).reject(
              new Error(
                "experimental_prefetchInRender feature flag is not enabled"
              )
            );
          }
        }
        return Reflect.get(target, key);
      }
    });
  }
  trackProp(key) {
    __privateGet(this, _trackedProps).add(key);
  }
  getCurrentQuery() {
    return __privateGet(this, _currentQuery);
  }
  refetch({ ...options } = {}) {
    return this.fetch({
      ...options
    });
  }
  fetchOptimistic(options) {
    const defaultedOptions = __privateGet(this, _client).defaultQueryOptions(options);
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), defaultedOptions);
    return query.fetch().then(() => this.createResult(query, defaultedOptions));
  }
  fetch(fetchOptions) {
    return __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this, {
      ...fetchOptions,
      cancelRefetch: fetchOptions.cancelRefetch ?? true
    }).then(() => {
      this.updateResult();
      return __privateGet(this, _currentResult);
    });
  }
  createResult(query, options) {
    var _a2;
    const prevQuery = __privateGet(this, _currentQuery);
    const prevOptions = this.options;
    const prevResult = __privateGet(this, _currentResult);
    const prevResultState = __privateGet(this, _currentResultState);
    const prevResultOptions = __privateGet(this, _currentResultOptions);
    const queryChange = query !== prevQuery;
    const queryInitialState = queryChange ? query.state : __privateGet(this, _currentQueryInitialState);
    const { state } = query;
    let newState = { ...state };
    let isPlaceholderData = false;
    let data;
    if (options._optimisticResults) {
      const mounted = this.hasListeners();
      const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
      const fetchOptionally = mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
      if (fetchOnMount || fetchOptionally) {
        newState = {
          ...newState,
          ...fetchState(state.data, query.options)
        };
      }
      if (options._optimisticResults === "isRestoring") {
        newState.fetchStatus = "idle";
      }
    }
    let { error, errorUpdatedAt, status } = newState;
    data = newState.data;
    let skipSelect = false;
    if (options.placeholderData !== void 0 && data === void 0 && status === "pending") {
      let placeholderData;
      if ((prevResult == null ? void 0 : prevResult.isPlaceholderData) && options.placeholderData === (prevResultOptions == null ? void 0 : prevResultOptions.placeholderData)) {
        placeholderData = prevResult.data;
        skipSelect = true;
      } else {
        placeholderData = typeof options.placeholderData === "function" ? options.placeholderData(
          (_a2 = __privateGet(this, _lastQueryWithDefinedData)) == null ? void 0 : _a2.state.data,
          __privateGet(this, _lastQueryWithDefinedData)
        ) : options.placeholderData;
      }
      if (placeholderData !== void 0) {
        status = "success";
        data = replaceData(
          prevResult == null ? void 0 : prevResult.data,
          placeholderData,
          options
        );
        isPlaceholderData = true;
      }
    }
    if (options.select && data !== void 0 && !skipSelect) {
      if (prevResult && data === (prevResultState == null ? void 0 : prevResultState.data) && options.select === __privateGet(this, _selectFn)) {
        data = __privateGet(this, _selectResult);
      } else {
        try {
          __privateSet(this, _selectFn, options.select);
          data = options.select(data);
          data = replaceData(prevResult == null ? void 0 : prevResult.data, data, options);
          __privateSet(this, _selectResult, data);
          __privateSet(this, _selectError, null);
        } catch (selectError) {
          __privateSet(this, _selectError, selectError);
        }
      }
    }
    if (__privateGet(this, _selectError)) {
      error = __privateGet(this, _selectError);
      data = __privateGet(this, _selectResult);
      errorUpdatedAt = Date.now();
      status = "error";
    }
    const isFetching = newState.fetchStatus === "fetching";
    const isPending = status === "pending";
    const isError = status === "error";
    const isLoading = isPending && isFetching;
    const hasData = data !== void 0;
    const result = {
      status,
      fetchStatus: newState.fetchStatus,
      isPending,
      isSuccess: status === "success",
      isError,
      isInitialLoading: isLoading,
      isLoading,
      data,
      dataUpdatedAt: newState.dataUpdatedAt,
      error,
      errorUpdatedAt,
      failureCount: newState.fetchFailureCount,
      failureReason: newState.fetchFailureReason,
      errorUpdateCount: newState.errorUpdateCount,
      isFetched: query.isFetched(),
      isFetchedAfterMount: newState.dataUpdateCount > queryInitialState.dataUpdateCount || newState.errorUpdateCount > queryInitialState.errorUpdateCount,
      isFetching,
      isRefetching: isFetching && !isPending,
      isLoadingError: isError && !hasData,
      isPaused: newState.fetchStatus === "paused",
      isPlaceholderData,
      isRefetchError: isError && hasData,
      isStale: isStale(query, options),
      refetch: this.refetch,
      promise: __privateGet(this, _currentThenable),
      isEnabled: resolveEnabled(options.enabled, query) !== false
    };
    const nextResult = result;
    if (this.options.experimental_prefetchInRender) {
      const hasResultData = nextResult.data !== void 0;
      const isErrorWithoutData = nextResult.status === "error" && !hasResultData;
      const finalizeThenableIfPossible = (thenable) => {
        if (isErrorWithoutData) {
          thenable.reject(nextResult.error);
        } else if (hasResultData) {
          thenable.resolve(nextResult.data);
        }
      };
      const recreateThenable = () => {
        const pending = __privateSet(this, _currentThenable, nextResult.promise = pendingThenable());
        finalizeThenableIfPossible(pending);
      };
      const prevThenable = __privateGet(this, _currentThenable);
      switch (prevThenable.status) {
        case "pending":
          if (query.queryHash === prevQuery.queryHash) {
            finalizeThenableIfPossible(prevThenable);
          }
          break;
        case "fulfilled":
          if (isErrorWithoutData || nextResult.data !== prevThenable.value) {
            recreateThenable();
          }
          break;
        case "rejected":
          if (!isErrorWithoutData || nextResult.error !== prevThenable.reason) {
            recreateThenable();
          }
          break;
      }
    }
    return nextResult;
  }
  updateResult() {
    const prevResult = __privateGet(this, _currentResult);
    const nextResult = this.createResult(__privateGet(this, _currentQuery), this.options);
    __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    __privateSet(this, _currentResultOptions, this.options);
    if (__privateGet(this, _currentResultState).data !== void 0) {
      __privateSet(this, _lastQueryWithDefinedData, __privateGet(this, _currentQuery));
    }
    if (shallowEqualObjects(nextResult, prevResult)) {
      return;
    }
    __privateSet(this, _currentResult, nextResult);
    const shouldNotifyListeners = () => {
      if (!prevResult) {
        return true;
      }
      const { notifyOnChangeProps } = this.options;
      const notifyOnChangePropsValue = typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
      if (notifyOnChangePropsValue === "all" || !notifyOnChangePropsValue && !__privateGet(this, _trackedProps).size) {
        return true;
      }
      const includedProps = new Set(
        notifyOnChangePropsValue ?? __privateGet(this, _trackedProps)
      );
      if (this.options.throwOnError) {
        includedProps.add("error");
      }
      return Object.keys(__privateGet(this, _currentResult)).some((key) => {
        const typedKey = key;
        const changed = __privateGet(this, _currentResult)[typedKey] !== prevResult[typedKey];
        return changed && includedProps.has(typedKey);
      });
    };
    __privateMethod(this, _QueryObserver_instances, notify_fn).call(this, { listeners: shouldNotifyListeners() });
  }
  onQueryUpdate() {
    this.updateResult();
    if (this.hasListeners()) {
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
}, _client = new WeakMap(), _currentQuery = new WeakMap(), _currentQueryInitialState = new WeakMap(), _currentResult = new WeakMap(), _currentResultState = new WeakMap(), _currentResultOptions = new WeakMap(), _currentThenable = new WeakMap(), _selectError = new WeakMap(), _selectFn = new WeakMap(), _selectResult = new WeakMap(), _lastQueryWithDefinedData = new WeakMap(), _staleTimeoutId = new WeakMap(), _refetchIntervalId = new WeakMap(), _currentRefetchInterval = new WeakMap(), _trackedProps = new WeakMap(), _QueryObserver_instances = new WeakSet(), executeFetch_fn = function(fetchOptions) {
  __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
  let promise = __privateGet(this, _currentQuery).fetch(
    this.options,
    fetchOptions
  );
  if (!(fetchOptions == null ? void 0 : fetchOptions.throwOnError)) {
    promise = promise.catch(noop);
  }
  return promise;
}, updateStaleTimeout_fn = function() {
  __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
  const staleTime = resolveStaleTime(
    this.options.staleTime,
    __privateGet(this, _currentQuery)
  );
  if (environmentManager.isServer() || __privateGet(this, _currentResult).isStale || !isValidTimeout(staleTime)) {
    return;
  }
  const time = timeUntilStale(__privateGet(this, _currentResult).dataUpdatedAt, staleTime);
  const timeout = time + 1;
  __privateSet(this, _staleTimeoutId, timeoutManager.setTimeout(() => {
    if (!__privateGet(this, _currentResult).isStale) {
      this.updateResult();
    }
  }, timeout));
}, computeRefetchInterval_fn = function() {
  return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(__privateGet(this, _currentQuery)) : this.options.refetchInterval) ?? false;
}, updateRefetchInterval_fn = function(nextInterval) {
  __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
  __privateSet(this, _currentRefetchInterval, nextInterval);
  if (environmentManager.isServer() || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) === false || !isValidTimeout(__privateGet(this, _currentRefetchInterval)) || __privateGet(this, _currentRefetchInterval) === 0) {
    return;
  }
  __privateSet(this, _refetchIntervalId, timeoutManager.setInterval(() => {
    if (this.options.refetchIntervalInBackground || focusManager.isFocused()) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
  }, __privateGet(this, _currentRefetchInterval)));
}, updateTimers_fn = function() {
  __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
  __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this));
}, clearStaleTimeout_fn = function() {
  if (__privateGet(this, _staleTimeoutId)) {
    timeoutManager.clearTimeout(__privateGet(this, _staleTimeoutId));
    __privateSet(this, _staleTimeoutId, void 0);
  }
}, clearRefetchInterval_fn = function() {
  if (__privateGet(this, _refetchIntervalId)) {
    timeoutManager.clearInterval(__privateGet(this, _refetchIntervalId));
    __privateSet(this, _refetchIntervalId, void 0);
  }
}, updateQuery_fn = function() {
  const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), this.options);
  if (query === __privateGet(this, _currentQuery)) {
    return;
  }
  const prevQuery = __privateGet(this, _currentQuery);
  __privateSet(this, _currentQuery, query);
  __privateSet(this, _currentQueryInitialState, query.state);
  if (this.hasListeners()) {
    prevQuery == null ? void 0 : prevQuery.removeObserver(this);
    query.addObserver(this);
  }
}, notify_fn = function(notifyOptions) {
  notifyManager.batch(() => {
    if (notifyOptions.listeners) {
      this.listeners.forEach((listener) => {
        listener(__privateGet(this, _currentResult));
      });
    }
    __privateGet(this, _client).getQueryCache().notify({
      query: __privateGet(this, _currentQuery),
      type: "observerResultsUpdated"
    });
  });
}, _a);
function shouldLoadOnMount(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.state.data === void 0 && !(query.state.status === "error" && options.retryOnMount === false);
}
function shouldFetchOnMount(query, options) {
  return shouldLoadOnMount(query, options) || query.state.data !== void 0 && shouldFetchOn(query, options, options.refetchOnMount);
}
function shouldFetchOn(query, options, field) {
  if (resolveEnabled(options.enabled, query) !== false && resolveStaleTime(options.staleTime, query) !== "static") {
    const value = typeof field === "function" ? field(query) : field;
    return value === "always" || value !== false && isStale(query, options);
  }
  return false;
}
function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
  return (query !== prevQuery || resolveEnabled(prevOptions.enabled, query) === false) && (!options.suspense || query.state.status !== "error") && isStale(query, options);
}
function isStale(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.isStaleByTime(resolveStaleTime(options.staleTime, query));
}
function shouldAssignObserverCurrentProperties(observer, optimisticResult) {
  if (!shallowEqualObjects(observer.getCurrentResult(), optimisticResult)) {
    return true;
  }
  return false;
}
var MutationObserver = (_b = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client2);
    __privateAdd(this, _currentResult2);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client2, client);
    this.setOptions(options);
    this.bindMethods();
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  setOptions(options) {
    var _a2;
    const prevOptions = this.options;
    this.options = __privateGet(this, _client2).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client2).getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: __privateGet(this, _currentMutation),
        observer: this
      });
    }
    if ((prevOptions == null ? void 0 : prevOptions.mutationKey) && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) {
      this.reset();
    } else if (((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state.status) === "pending") {
      __privateGet(this, _currentMutation).setOptions(this.options);
    }
  }
  onUnsubscribe() {
    var _a2;
    if (!this.hasListeners()) {
      (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    }
  }
  onMutationUpdate(action) {
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn2).call(this, action);
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult2);
  }
  reset() {
    var _a2;
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn2).call(this);
  }
  mutate(variables, options) {
    var _a2;
    __privateSet(this, _mutateOptions, options);
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client2).getMutationCache().build(__privateGet(this, _client2), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client2 = new WeakMap(), _currentResult2 = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a2;
  const state = ((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state) ?? getDefaultState();
  __privateSet(this, _currentResult2, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn2 = function(action) {
  notifyManager.batch(() => {
    var _a2, _b2, _c, _d, _e, _f, _g, _h;
    if (__privateGet(this, _mutateOptions) && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult2).variables;
      const onMutateResult = __privateGet(this, _currentResult2).context;
      const context = {
        client: __privateGet(this, _client2),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_b2 = (_a2 = __privateGet(this, _mutateOptions)).onSuccess) == null ? void 0 : _b2.call(
            _a2,
            action.data,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_d = (_c = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _d.call(
            _c,
            action.data,
            null,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      } else if ((action == null ? void 0 : action.type) === "error") {
        try {
          (_f = (_e = __privateGet(this, _mutateOptions)).onError) == null ? void 0 : _f.call(
            _e,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_h = (_g = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _h.call(
            _g,
            void 0,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      }
    }
    this.listeners.forEach((listener) => {
      listener(__privateGet(this, _currentResult2));
    });
  });
}, _b);
var IsRestoringContext = reactExports.createContext(false);
var useIsRestoring = () => reactExports.useContext(IsRestoringContext);
IsRestoringContext.Provider;
function createValue() {
  let isReset = false;
  return {
    clearReset: () => {
      isReset = false;
    },
    reset: () => {
      isReset = true;
    },
    isReset: () => {
      return isReset;
    }
  };
}
var QueryErrorResetBoundaryContext = reactExports.createContext(createValue());
var useQueryErrorResetBoundary = () => reactExports.useContext(QueryErrorResetBoundaryContext);
var ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query) => {
  const throwOnError = (query == null ? void 0 : query.state.error) && typeof options.throwOnError === "function" ? shouldThrowError(options.throwOnError, [query.state.error, query]) : options.throwOnError;
  if (options.suspense || options.experimental_prefetchInRender || throwOnError) {
    if (!errorResetBoundary.isReset()) {
      options.retryOnMount = false;
    }
  }
};
var useClearResetErrorBoundary = (errorResetBoundary) => {
  reactExports.useEffect(() => {
    errorResetBoundary.clearReset();
  }, [errorResetBoundary]);
};
var getHasError = ({
  result,
  errorResetBoundary,
  throwOnError,
  query,
  suspense
}) => {
  return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || shouldThrowError(throwOnError, [result.error, query]));
};
var ensureSuspenseTimers = (defaultedOptions) => {
  if (defaultedOptions.suspense) {
    const MIN_SUSPENSE_TIME_MS = 1e3;
    const clamp = (value) => value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
    const originalStaleTime = defaultedOptions.staleTime;
    defaultedOptions.staleTime = typeof originalStaleTime === "function" ? (...args) => clamp(originalStaleTime(...args)) : clamp(originalStaleTime);
    if (typeof defaultedOptions.gcTime === "number") {
      defaultedOptions.gcTime = Math.max(
        defaultedOptions.gcTime,
        MIN_SUSPENSE_TIME_MS
      );
    }
  }
};
var willFetch = (result, isRestoring) => result.isLoading && result.isFetching && !isRestoring;
var shouldSuspend = (defaultedOptions, result) => (defaultedOptions == null ? void 0 : defaultedOptions.suspense) && result.isPending;
var fetchOptimistic = (defaultedOptions, observer, errorResetBoundary) => observer.fetchOptimistic(defaultedOptions).catch(() => {
  errorResetBoundary.clearReset();
});
function useBaseQuery(options, Observer, queryClient) {
  var _a2, _b2, _c, _d;
  const isRestoring = useIsRestoring();
  const errorResetBoundary = useQueryErrorResetBoundary();
  const client = useQueryClient();
  const defaultedOptions = client.defaultQueryOptions(options);
  (_b2 = (_a2 = client.getDefaultOptions().queries) == null ? void 0 : _a2._experimental_beforeQuery) == null ? void 0 : _b2.call(
    _a2,
    defaultedOptions
  );
  const query = client.getQueryCache().get(defaultedOptions.queryHash);
  defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : "optimistic";
  ensureSuspenseTimers(defaultedOptions);
  ensurePreventErrorBoundaryRetry(defaultedOptions, errorResetBoundary, query);
  useClearResetErrorBoundary(errorResetBoundary);
  const isNewCacheEntry = !client.getQueryCache().get(defaultedOptions.queryHash);
  const [observer] = reactExports.useState(
    () => new Observer(
      client,
      defaultedOptions
    )
  );
  const result = observer.getOptimisticResult(defaultedOptions);
  const shouldSubscribe = !isRestoring && options.subscribed !== false;
  reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => {
        const unsubscribe = shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop;
        observer.updateResult();
        return unsubscribe;
      },
      [observer, shouldSubscribe]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  reactExports.useEffect(() => {
    observer.setOptions(defaultedOptions);
  }, [defaultedOptions, observer]);
  if (shouldSuspend(defaultedOptions, result)) {
    throw fetchOptimistic(defaultedOptions, observer, errorResetBoundary);
  }
  if (getHasError({
    result,
    errorResetBoundary,
    throwOnError: defaultedOptions.throwOnError,
    query,
    suspense: defaultedOptions.suspense
  })) {
    throw result.error;
  }
  (_d = (_c = client.getDefaultOptions().queries) == null ? void 0 : _c._experimental_afterQuery) == null ? void 0 : _d.call(
    _c,
    defaultedOptions,
    result
  );
  if (defaultedOptions.experimental_prefetchInRender && !environmentManager.isServer() && willFetch(result, isRestoring)) {
    const promise = isNewCacheEntry ? (
      // Fetch immediately on render in order to ensure `.promise` is resolved even if the component is unmounted
      fetchOptimistic(defaultedOptions, observer, errorResetBoundary)
    ) : (
      // subscribe to the "cache promise" so that we can finalize the currentThenable once data comes in
      query == null ? void 0 : query.promise
    );
    promise == null ? void 0 : promise.catch(noop).finally(() => {
      observer.updateResult();
    });
  }
  return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}
function useQuery(options, queryClient) {
  return useBaseQuery(options, QueryObserver);
}
function useMutation(options, queryClient) {
  const client = useQueryClient();
  const [observer] = reactExports.useState(
    () => new MutationObserver(
      client,
      options
    )
  );
  reactExports.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)),
      [observer]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  const mutate = reactExports.useCallback(
    (variables, mutateOptions) => {
      observer.mutate(variables, mutateOptions).catch(noop);
    },
    [observer]
  );
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) {
    throw result.error;
  }
  return { ...result, mutate, mutateAsync: result.mutate };
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode);
function ProductCard({
  product,
  className,
  variant = "default"
}) {
  const { addItem } = useCartStore();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlistStore();
  const wishlisted = isInWishlist(product.id);
  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    wishlisted ? removeFromWishlist(product.id) : addToWishlist(product.id);
  };
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };
  const formatPrice = (p) => new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0
  }).format(p);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop/$productId", params: { productId: product.id }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.article,
    {
      "data-ocid": "product-card",
      whileHover: { y: -4 },
      transition: { duration: 0.3, ease: "easeOut" },
      className: cn(
        "group relative glass rounded-2xl overflow-hidden cursor-pointer",
        "border border-border/30 hover:border-primary/40",
        "transition-smooth hover:shadow-glow-subtle",
        variant === "featured" && "rounded-3xl",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn(
              "relative overflow-hidden bg-muted/20",
              variant === "compact" ? "aspect-[4/3]" : "aspect-square"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: product.images[0],
                  alt: product.name,
                  loading: "lazy",
                  className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 left-3 flex gap-1.5", children: [
                product.isNew && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-body font-medium tracking-widest uppercase bg-primary text-primary-foreground px-2 py-0.5 rounded-full", children: "New" }),
                product.comparePrice && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-body font-medium tracking-widest uppercase bg-destructive/90 text-destructive-foreground px-2 py-0.5 rounded-full", children: "Sale" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  "data-ocid": "wishlist-toggle",
                  onClick: toggleWishlist,
                  "aria-label": wishlisted ? "Remove from wishlist" : "Add to wishlist",
                  type: "button",
                  className: cn(
                    "absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center",
                    "glass transition-smooth",
                    wishlisted ? "text-primary" : "text-muted-foreground hover:text-primary"
                  ),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: cn("w-4 h-4", wishlisted && "fill-current") })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": "quick-view-btn",
                  onClick: handleAddToCart,
                  className: "w-full flex items-center justify-center gap-2 py-2 px-4 rounded-full bg-primary text-primary-foreground text-xs font-body font-medium tracking-widest uppercase hover:bg-primary/90 transition-smooth",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" }),
                    "Add to Cart"
                  ]
                }
              ) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-widest uppercase font-body text-primary/80", children: product.metal }),
            product.gemstone !== "None" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40", children: "·" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-widest uppercase font-body text-muted-foreground", children: product.gemstone })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display italic text-base md:text-lg text-foreground leading-tight truncate", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body line-clamp-1", children: product.subtitle }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body font-medium text-foreground", children: formatPrice(product.price) }),
              product.comparePrice && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground line-through", children: formatPrice(product.comparePrice) })
            ] }),
            product.reviewCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-xs", children: "★" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body", children: product.rating })
            ] })
          ] })
        ] })
      ]
    }
  ) });
}
const mockProducts = [
  {
    id: "ring-celestial-001",
    name: "The Celestial Ring",
    subtitle: "Sapphire & Diamond Pavé",
    description: "An oval sapphire of celestial blue, cradled in a rose gold setting adorned with brilliant-cut diamonds. Each stone is hand-selected for exceptional clarity and colour, creating a piece that captures the depth of a midnight sky.",
    price: 18500,
    comparePrice: 22e3,
    images: ["/assets/generated/product-ring-celestial.dim_800x800.jpg"],
    category: "Ring",
    metal: "Rose Gold",
    gemstone: "Sapphire",
    occasion: ["Engagement", "Anniversary", "Statement"],
    collection: "Celestial",
    isFeatured: true,
    isNew: true,
    inStock: true,
    rating: 4.9,
    reviewCount: 47,
    weight: "4.2g",
    tags: ["sapphire", "diamond", "pavé", "rose gold", "engagement"]
  },
  {
    id: "necklace-aurora-002",
    name: "Aurora Necklace",
    subtitle: "Diamond & Pearl Strand",
    description: "A luminous cascade of South Sea pearls interspersed with brilliant-cut diamond rondelles, suspending a breathtaking pear-shaped diamond drop. Handcrafted in 18k white gold for a timeless silhouette.",
    price: 24800,
    images: ["/assets/generated/product-necklace-aurora.dim_800x800.jpg"],
    category: "Necklace",
    metal: "White Gold",
    gemstone: "Pearl",
    occasion: ["Wedding", "Anniversary", "Statement"],
    collection: "Aurora",
    isFeatured: true,
    isNew: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 32,
    tags: ["pearl", "diamond", "necklace", "white gold", "wedding"]
  },
  {
    id: "earrings-eternal-003",
    name: "Eternal Earrings",
    subtitle: "Teardrop Diamond Drop",
    description: "Elongated teardrop diamonds set in platinum, cascading with effortless elegance. The pear-shaped stones are matched for exceptional fire and brilliance, catching light with every movement.",
    price: 15200,
    images: ["/assets/generated/product-earrings-eternal.dim_800x800.jpg"],
    category: "Earrings",
    metal: "Platinum",
    gemstone: "Diamond",
    occasion: ["Wedding", "Statement", "Anniversary"],
    collection: "Eternal",
    isFeatured: true,
    isNew: false,
    inStock: true,
    rating: 4.9,
    reviewCount: 28,
    tags: ["diamond", "earrings", "platinum", "teardrop", "wedding"]
  },
  {
    id: "bracelet-celestine-004",
    name: "Celestine Bracelet",
    subtitle: "Emerald & Diamond Tennis",
    description: "A continuous line of Colombian emeralds alternating with brilliant-cut diamonds in 18k yellow gold. Rich green gemstones are selected for their vivid hue and exceptional clarity, creating a vibrant statement.",
    price: 31e3,
    images: ["/assets/generated/product-bracelet-celestine.dim_800x800.jpg"],
    category: "Bracelet",
    metal: "Yellow Gold",
    gemstone: "Emerald",
    occasion: ["Statement", "Anniversary", "Gift"],
    collection: "Celestial",
    isFeatured: true,
    isNew: true,
    inStock: true,
    rating: 4.7,
    reviewCount: 19,
    tags: ["emerald", "diamond", "bracelet", "yellow gold", "tennis"]
  },
  {
    id: "pendant-rouge-005",
    name: "Rouge Pendant",
    subtitle: "Burma Ruby in Gold Filigree",
    description: "A rare Burma ruby of exceptional pigeon-blood red, set within hand-crafted 22k yellow gold filigree inspired by ancient celestial maps. Suspended on a fine Venetian gold chain.",
    price: 42e3,
    images: ["/assets/generated/product-pendant-rouge.dim_800x800.jpg"],
    category: "Pendant",
    metal: "Yellow Gold",
    gemstone: "Ruby",
    occasion: ["Statement", "Gift", "Anniversary"],
    collection: "Maison Exclusif",
    isFeatured: true,
    isNew: true,
    inStock: true,
    rating: 5,
    reviewCount: 11,
    tags: ["ruby", "pendant", "yellow gold", "filigree", "statement"]
  },
  {
    id: "ring-solitaire-006",
    name: "Lumière Solitaire",
    subtitle: "Round Brilliant Diamond",
    description: "A perfectly proportioned round brilliant diamond of D colour and IF clarity, set in a six-claw platinum solitaire. Simple in form, extraordinary in presence. The quintessential engagement ring.",
    price: 28500,
    images: ["/assets/generated/product-ring-celestial.dim_800x800.jpg"],
    category: "Ring",
    metal: "Platinum",
    gemstone: "Diamond",
    occasion: ["Engagement", "Wedding"],
    collection: "Lumière",
    isFeatured: false,
    isNew: false,
    inStock: true,
    rating: 4.9,
    reviewCount: 64,
    tags: ["diamond", "solitaire", "platinum", "engagement"]
  },
  {
    id: "necklace-cosmos-007",
    name: "Cosmos Necklace",
    subtitle: "Amethyst & Diamond Halo",
    description: "A deep violet amethyst of exceptional saturation, encircled by a diamond halo and suspended from a rose gold chain with diamond accents. Evokes the mystery of deep space.",
    price: 9800,
    images: ["/assets/generated/product-necklace-aurora.dim_800x800.jpg"],
    category: "Necklace",
    metal: "Rose Gold",
    gemstone: "Amethyst",
    occasion: ["Everyday", "Gift", "Anniversary"],
    collection: "Cosmos",
    isFeatured: false,
    isNew: true,
    inStock: true,
    rating: 4.6,
    reviewCount: 22,
    tags: ["amethyst", "diamond", "necklace", "rose gold", "halo"]
  },
  {
    id: "earrings-stud-008",
    name: "Nova Studs",
    subtitle: "Diamond Cluster Studs",
    description: "Seven brilliant-cut diamonds arranged in a flower cluster, set in 18k white gold. A modern interpretation of the classic stud earring, radiating subtle luxury for everyday wear.",
    price: 6400,
    images: ["/assets/generated/product-earrings-eternal.dim_800x800.jpg"],
    category: "Earrings",
    metal: "White Gold",
    gemstone: "Diamond",
    occasion: ["Everyday", "Gift"],
    collection: "Nova",
    isFeatured: false,
    isNew: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 88,
    tags: ["diamond", "studs", "white gold", "cluster", "everyday"]
  },
  {
    id: "ring-eternity-009",
    name: "Eternity Band",
    subtitle: "Full Diamond Channel Set",
    description: "A full circle of channel-set brilliant-cut diamonds in 18k yellow gold. Symbolising eternal love, each diamond is precisely matched for colour and clarity in this endless band of light.",
    price: 12400,
    images: ["/assets/generated/product-ring-celestial.dim_800x800.jpg"],
    category: "Ring",
    metal: "Yellow Gold",
    gemstone: "Diamond",
    occasion: ["Wedding", "Anniversary", "Engagement"],
    collection: "Eternal",
    isFeatured: false,
    isNew: false,
    inStock: true,
    rating: 4.9,
    reviewCount: 51,
    tags: ["diamond", "eternity", "yellow gold", "wedding", "band"]
  },
  {
    id: "bracelet-cuff-010",
    name: "Solar Cuff",
    subtitle: "Sculptural Gold Bangle",
    description: "A wide sculptural bangle in hammered 22k yellow gold, inspired by ancient solar symbols. Diamond-set sun motifs punctuate the surface, creating a bold architectural statement.",
    price: 16800,
    images: ["/assets/generated/product-bracelet-celestine.dim_800x800.jpg"],
    category: "Bracelet",
    metal: "Yellow Gold",
    gemstone: "Diamond",
    occasion: ["Statement", "Gift"],
    collection: "Maison Exclusif",
    isFeatured: false,
    isNew: true,
    inStock: true,
    rating: 4.7,
    reviewCount: 14,
    tags: ["gold", "bangle", "cuff", "diamond", "sculptural"]
  },
  {
    id: "necklace-pearl-011",
    name: "Éclat Pearl Collar",
    subtitle: "Akoya Pearl Choker",
    description: "A triple strand of perfectly matched Akoya pearls with an 18k white gold and diamond clasp. A timeless piece that transitions effortlessly from day to evening.",
    price: 8900,
    images: ["/assets/generated/product-necklace-aurora.dim_800x800.jpg"],
    category: "Necklace",
    metal: "White Gold",
    gemstone: "Pearl",
    occasion: ["Everyday", "Wedding", "Gift"],
    collection: "Lumière",
    isFeatured: false,
    isNew: false,
    inStock: true,
    rating: 4.6,
    reviewCount: 36,
    tags: ["pearl", "choker", "white gold", "akoya", "collar"]
  },
  {
    id: "earrings-hoop-012",
    name: "Orbit Hoops",
    subtitle: "Diamond-Paved Gold Hoops",
    description: "Medium-sized hoops in 18k yellow gold, fully pavé-set with brilliant-cut diamonds inside and out. Contemporary and glamorous, these hoops catch light from every angle.",
    price: 7200,
    images: ["/assets/generated/product-earrings-eternal.dim_800x800.jpg"],
    category: "Earrings",
    metal: "Yellow Gold",
    gemstone: "Diamond",
    occasion: ["Everyday", "Statement"],
    collection: "Cosmos",
    isFeatured: false,
    isNew: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 43,
    tags: ["diamond", "hoops", "yellow gold", "pavé", "everyday"]
  },
  {
    id: "ring-ruby-013",
    name: "Ardent Ring",
    subtitle: "Ruby & Diamond Cluster",
    description: "A cushion-cut Burma ruby flanked by pear-shaped diamonds in 18k rose gold. The deep red of the ruby contrasts beautifully with the warmth of rose gold, evoking passion and vitality.",
    price: 19600,
    images: ["/assets/generated/product-ring-celestial.dim_800x800.jpg"],
    category: "Ring",
    metal: "Rose Gold",
    gemstone: "Ruby",
    occasion: ["Anniversary", "Statement", "Gift"],
    collection: "Maison Exclusif",
    isFeatured: false,
    isNew: true,
    inStock: true,
    rating: 4.8,
    reviewCount: 18,
    tags: ["ruby", "diamond", "rose gold", "cluster", "statement"]
  },
  {
    id: "pendant-star-014",
    name: "Stellar Pendant",
    subtitle: "Star Diamond in White Gold",
    description: "A five-pointed star crafted in 18k white gold, set with marquise and brilliant-cut diamonds. A celestial token of radiance, perfect as a meaningful gift or personal talisman.",
    price: 5400,
    images: ["/assets/generated/product-pendant-rouge.dim_800x800.jpg"],
    category: "Pendant",
    metal: "White Gold",
    gemstone: "Diamond",
    occasion: ["Everyday", "Gift"],
    collection: "Nova",
    isFeatured: false,
    isNew: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 29,
    tags: ["diamond", "star", "white gold", "pendant", "gift"]
  },
  {
    id: "bracelet-emerald-015",
    name: "Verdant Bangle",
    subtitle: "Emerald & Gold Statement",
    description: "A hinged bangle in 18k yellow gold set with cabochon emeralds and brilliant-cut diamond accents. Inspired by the lush gardens of a celestial paradise.",
    price: 22e3,
    images: ["/assets/generated/product-bracelet-celestine.dim_800x800.jpg"],
    category: "Bracelet",
    metal: "Yellow Gold",
    gemstone: "Emerald",
    occasion: ["Statement", "Anniversary"],
    collection: "Aurora",
    isFeatured: false,
    isNew: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 9,
    tags: ["emerald", "bangle", "yellow gold", "statement", "gift"]
  }
];
function useProducts(filter) {
  return useQuery({
    queryKey: ["products", filter],
    queryFn: async () => {
      let products = [...mockProducts];
      if (filter == null ? void 0 : filter.category) {
        products = products.filter((p) => p.category === filter.category);
      }
      if (filter == null ? void 0 : filter.metal) {
        products = products.filter((p) => p.metal === filter.metal);
      }
      if (filter == null ? void 0 : filter.gemstone) {
        products = products.filter((p) => p.gemstone === filter.gemstone);
      }
      if ((filter == null ? void 0 : filter.minPrice) !== void 0) {
        products = products.filter((p) => p.price >= filter.minPrice);
      }
      if ((filter == null ? void 0 : filter.maxPrice) !== void 0) {
        products = products.filter((p) => p.price <= filter.maxPrice);
      }
      if (filter == null ? void 0 : filter.collection) {
        products = products.filter((p) => p.collection === filter.collection);
      }
      if (filter == null ? void 0 : filter.search) {
        const term = filter.search.toLowerCase();
        products = products.filter(
          (p) => p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term) || p.tags.some((t) => t.toLowerCase().includes(term))
        );
      }
      return products;
    },
    staleTime: 5 * 60 * 1e3
  });
}
function useProduct(id) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => mockProducts.find((p) => p.id === id) ?? null,
    enabled: !!id
  });
}
function useFeaturedProducts() {
  return useQuery({
    queryKey: ["products", "featured"],
    queryFn: async () => mockProducts.filter((p) => p.isFeatured),
    staleTime: 5 * 60 * 1e3
  });
}
function useNewArrivals() {
  return useQuery({
    queryKey: ["products", "new"],
    queryFn: async () => mockProducts.filter((p) => p.isNew),
    staleTime: 5 * 60 * 1e3
  });
}
function useProductReviews(productId) {
  return useQuery({
    queryKey: ["reviews", productId],
    queryFn: async () => [],
    enabled: !!productId
  });
}
function useAddReview() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars) => {
      return vars.productId;
    },
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ["reviews", vars.productId] });
    }
  });
}
export {
  ProductCard as P,
  useFeaturedProducts as a,
  useProducts as b,
  useProduct as c,
  useProductReviews as d,
  useAddReview as e,
  mockProducts as m,
  useNewArrivals as u
};
